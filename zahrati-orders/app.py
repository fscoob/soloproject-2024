"""
تطبيق طلبات زهرتي — Zahrati orders app.

خادم صغير بمكتبة بايثون القياسية فقط (بدون تثبيت أي شيء):
- صفحة للعملاء لإرسال الطلبات (تعمل على الجوال والكمبيوتر).
- لوحة إدارة لمتابعة الطلبات والعملاء والنقاط والسحوبات.
- قاعدة بيانات SQLite3 في ملف واحد: zahrati.db

التشغيل:
    python3 app.py            # ثم افتح http://localhost:8000
    python3 app.py --port 8080 --host 0.0.0.0
"""

import argparse
import csv
import hashlib
import hmac
import io
import json
import os
import re
import secrets
import sqlite3
import sys
import threading
import time
import webbrowser
from contextlib import contextmanager
from http import cookies
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, quote, urlparse
from urllib.request import urlopen

# ---------------------------------------------------------------- الإعدادات
BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"
DEFAULT_DB = BASE_DIR / "zahrati.db"

ON_IOS = sys.platform == "ios" or "Pythonista" in sys.executable
SHOP_NAME = "زهرتي"
POINTS_PER_ORDER = 10          # نقاط تُضاف للعميل مع كل طلب جديد
SESSION_HOURS = 12             # مدة بقاء دخول المدير
MAX_BODY = 64 * 1024           # أكبر حجم لطلب واحد
COUNTRY_CODE = "966"           # رمز الدولة لتحويل أرقام مثل 05xxxxxxxx إلى صيغة واتساب
CALLMEBOT_URL = "https://api.callmebot.com/whatsapp.php"

# أنواع الباقات التي تظهر للعميل (عدّلها كما تريد)
PRODUCTS = [
    "باقة جوري",
    "باقة توليب",
    "باقة زنبق",
    "باقة أقحوان",
    "تنسيق حسب الطلب",
]
OCCASIONS = ["عيد ميلاد", "زواج", "مولود جديد", "تخرج", "شكر وتقدير", "مواساة", "أخرى"]
STATUSES = ["جديد", "قيد التجهيز", "تم التوصيل", "ملغي"]

SCHEMA = """
CREATE TABLE IF NOT EXISTS customers (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    name        TEXT NOT NULL,
    phone       TEXT NOT NULL UNIQUE,
    email       TEXT,
    birthday    TEXT,
    consent     INTEGER NOT NULL DEFAULT 0,   -- موافقة على المسابقات والعروض
    points      INTEGER NOT NULL DEFAULT 0,
    created_at  TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);
CREATE TABLE IF NOT EXISTS orders (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id   INTEGER NOT NULL REFERENCES customers(id),
    product       TEXT NOT NULL,
    quantity      INTEGER NOT NULL DEFAULT 1,
    occasion      TEXT,
    recipient     TEXT,
    address       TEXT,
    delivery_date TEXT,
    delivery_time TEXT,
    card_message  TEXT,
    notes         TEXT,
    status        TEXT NOT NULL DEFAULT 'جديد',
    created_at    TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);
CREATE TABLE IF NOT EXISTS draws (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    title        TEXT NOT NULL,
    criteria     TEXT NOT NULL,
    customer_id  INTEGER REFERENCES customers(id),
    created_at   TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);
CREATE TABLE IF NOT EXISTS settings (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
"""


# ------------------------------------------------------------ قاعدة البيانات
class DB:
    def __init__(self, path):
        self.path = str(path)
        self.lock = threading.Lock()
        with self.connect() as c:
            c.executescript(SCHEMA)

    @contextmanager
    def connect(self):
        """اتصال يحفظ التغييرات عند النجاح ويتراجع عند الخطأ، ثم يُغلق دائماً."""
        conn = sqlite3.connect(self.path, timeout=10)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys = ON")
        try:
            with conn:
                yield conn
        finally:
            conn.close()

    def setting(self, key, make):
        """يقرأ إعداداً محفوظاً، وإن لم يوجد ينشئه ويحفظه."""
        with self.lock, self.connect() as c:
            row = c.execute("SELECT value FROM settings WHERE key=?", (key,)).fetchone()
            if row:
                return row["value"]
            value = make()
            c.execute("INSERT INTO settings(key, value) VALUES(?, ?)", (key, value))
            return value

    def get_setting(self, key, default=None):
        with self.connect() as c:
            row = c.execute("SELECT value FROM settings WHERE key=?", (key,)).fetchone()
        return row["value"] if row else default

    def set_setting(self, key, value):
        with self.lock, self.connect() as c:
            c.execute(
                "INSERT INTO settings(key, value) VALUES(?, ?) "
                "ON CONFLICT(key) DO UPDATE SET value=excluded.value",
                (key, value),
            )


def hash_password(password, salt=None):
    salt = salt or secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 200_000).hex()
    return f"{salt}${digest}"


def check_password(password, stored):
    salt, _, digest = stored.partition("$")
    return hmac.compare_digest(hash_password(password, salt), f"{salt}${digest}")


# ------------------------------------------------------------- التحقق والتنظيف
ARABIC_DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹", "01234567890123456789")


def clean_phone(value):
    digits = re.sub(r"[^\d+]", "", str(value or "").translate(ARABIC_DIGITS))
    return digits if 7 <= len(digits.lstrip("+")) <= 15 else None


def text(value, limit=300):
    return str(value or "").strip()[:limit]


def validate_order(data):
    """يرجع (بيانات منظفة، قائمة أخطاء)."""
    errors = []
    name = text(data.get("name"), 80)
    phone = clean_phone(data.get("phone"))
    product = text(data.get("product"), 80)
    try:
        quantity = int(data.get("quantity") or 1)
    except (TypeError, ValueError):
        quantity = 0
    if not name:
        errors.append("الاسم مطلوب")
    if not phone:
        errors.append("رقم الجوال غير صحيح")
    if product not in PRODUCTS:
        errors.append("اختر نوع الباقة")
    if not 1 <= quantity <= 50:
        errors.append("الكمية بين 1 و 50")
    date = text(data.get("delivery_date"), 10)
    if date and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date):
        errors.append("تاريخ التوصيل غير صحيح")
    email = text(data.get("email"), 120)
    if email and not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        errors.append("البريد الإلكتروني غير صحيح")
    birthday = text(data.get("birthday"), 10)
    if birthday and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", birthday):
        errors.append("تاريخ الميلاد غير صحيح")
    occasion = text(data.get("occasion"), 40)
    if occasion and occasion not in OCCASIONS:
        occasion = "أخرى"
    clean = {
        "name": name, "phone": phone, "email": email or None, "birthday": birthday or None,
        "consent": 1 if data.get("consent") in (True, 1, "1", "on", "true") else 0,
        "product": product, "quantity": quantity, "occasion": occasion or None,
        "recipient": text(data.get("recipient"), 80) or None,
        "address": text(data.get("address"), 300) or None,
        "delivery_date": date or None,
        "delivery_time": text(data.get("delivery_time"), 40) or None,
        "card_message": text(data.get("card_message"), 300) or None,
        "notes": text(data.get("notes"), 500) or None,
    }
    return clean, errors


# ------------------------------------------------------------------ واتساب
def intl_phone(value, country=COUNTRY_CODE):
    """يحوّل الرقم لصيغة واتساب الدولية بدون + (مثل 9665xxxxxxxx)."""
    digits = re.sub(r"\D", "", str(value or "").translate(ARABIC_DIGITS))
    if digits.startswith("00"):
        digits = digits[2:]
    elif digits.startswith("0"):
        digits = country + digits[1:]
    return digits if 8 <= len(digits) <= 15 else None


def wa_link(phone, message):
    number = intl_phone(phone)
    return f"https://wa.me/{number}?text={quote(message)}" if number else None


def order_message(order_id, o, points=None):
    lines = [
        f"طلب جديد رقم {order_id} — {SHOP_NAME}",
        f"العميل: {o['name']} ({o['phone']})",
        f"الطلب: {o['product']} × {o['quantity']}",
    ]
    for label, key in (("المناسبة", "occasion"), ("المستلم", "recipient"),
                       ("العنوان", "address"), ("التاريخ", "delivery_date"),
                       ("الوقت", "delivery_time"), ("البطاقة", "card_message"),
                       ("ملاحظات", "notes")):
        if o.get(key):
            lines.append(f"{label}: {o[key]}")
    if points is not None:
        lines.append(f"نقاط العميل: {points}")
    return "\n".join(lines)


def send_whatsapp(db, message):
    """يرسل رسالة لواتساب صاحب المتجر عبر CallMeBot. يرجع (نجح؟، وصف)."""
    phone = intl_phone(db.get_setting("wa_phone"))
    key = db.get_setting("callmebot_key")
    if not phone or not key:
        return False, "الإشعار التلقائي غير مفعّل: أضف رقم واتساب المتجر ومفتاح CallMeBot"
    url = f"{CALLMEBOT_URL}?phone={phone}&text={quote(message)}&apikey={quote(key)}"
    try:
        with urlopen(url, timeout=20) as r:
            body = r.read(2000).decode("utf-8", "replace")
        ok = r.status == 200 and "error" not in body.lower()
        result = (ok, "تم الإرسال" if ok else "رفضت الخدمة الرسالة: " + re.sub(r"<[^>]+>", " ", body)[:200].strip())
    except Exception as e:  # الشبكة أو الخدمة: لا نوقف الطلب بسببها
        result = (False, f"تعذّر الاتصال بخدمة الإشعار: {e.__class__.__name__}")
    db.set_setting("wa_last", json.dumps(
        {"ok": result[0], "info": result[1], "at": time.strftime("%Y-%m-%d %H:%M")}, ensure_ascii=False))
    return result


def notify_owner_async(db, message):
    if db.get_setting("wa_phone") and db.get_setting("callmebot_key"):
        threading.Thread(target=send_whatsapp, args=(db, message), daemon=True).start()


# ---------------------------------------------------------------- منطق العمل
def create_order(db, o):
    with db.lock, db.connect() as c:
        row = c.execute("SELECT id FROM customers WHERE phone=?", (o["phone"],)).fetchone()
        if row:
            cid = row["id"]
            # نحدّث الاسم والبيانات الاختيارية إن أُرسلت، والموافقة تبقى إن كانت مُعطاة سابقاً
            c.execute(
                "UPDATE customers SET name=?, email=COALESCE(?, email), "
                "birthday=COALESCE(?, birthday), consent=MAX(consent, ?), points=points+? WHERE id=?",
                (o["name"], o["email"], o["birthday"], o["consent"], POINTS_PER_ORDER, cid),
            )
        else:
            cid = c.execute(
                "INSERT INTO customers(name, phone, email, birthday, consent, points) "
                "VALUES(?,?,?,?,?,?)",
                (o["name"], o["phone"], o["email"], o["birthday"], o["consent"], POINTS_PER_ORDER),
            ).lastrowid
        oid = c.execute(
            "INSERT INTO orders(customer_id, product, quantity, occasion, recipient, address, "
            "delivery_date, delivery_time, card_message, notes) VALUES(?,?,?,?,?,?,?,?,?,?)",
            (cid, o["product"], o["quantity"], o["occasion"], o["recipient"], o["address"],
             o["delivery_date"], o["delivery_time"], o["card_message"], o["notes"]),
        ).lastrowid
        points = c.execute("SELECT points FROM customers WHERE id=?", (cid,)).fetchone()["points"]
    return {"order_id": oid, "points": points}


def list_orders(db, status=None, q=None):
    sql = ("SELECT o.*, c.name, c.phone FROM orders o JOIN customers c ON c.id=o.customer_id "
           "WHERE 1=1")
    args = []
    if status:
        sql += " AND o.status=?"
        args.append(status)
    if q:
        sql += " AND (c.name LIKE ? OR c.phone LIKE ? OR o.product LIKE ?)"
        args += [f"%{q}%"] * 3
    sql += " ORDER BY o.id DESC LIMIT 500"
    with db.connect() as c:
        return [dict(r) for r in c.execute(sql, args)]


def list_customers(db, q=None):
    sql = ("SELECT c.*, COUNT(o.id) AS orders_count, MAX(o.created_at) AS last_order "
           "FROM customers c LEFT JOIN orders o ON o.customer_id=c.id AND o.status!='ملغي' "
           "WHERE 1=1")
    args = []
    if q:
        sql += " AND (c.name LIKE ? OR c.phone LIKE ?)"
        args += [f"%{q}%"] * 2
    sql += " GROUP BY c.id ORDER BY c.points DESC, c.id DESC LIMIT 1000"
    with db.connect() as c:
        return [dict(r) for r in c.execute(sql, args)]


def eligible_customers(db, min_orders=1, since=None, consent_only=True):
    sql = ("SELECT c.id, c.name, c.phone, c.points, COUNT(o.id) AS n FROM customers c "
           "JOIN orders o ON o.customer_id=c.id AND o.status!='ملغي'")
    args = []
    if since:
        sql += " AND o.created_at >= ?"
        args.append(since)
    sql += " WHERE 1=1"
    if consent_only:
        sql += " AND c.consent=1"
    sql += " GROUP BY c.id HAVING n >= ?"
    args.append(min_orders)
    with db.connect() as c:
        return [dict(r) for r in c.execute(sql, args)]


def run_draw(db, title, min_orders=1, since=None, consent_only=True):
    pool = eligible_customers(db, min_orders, since, consent_only)
    criteria = json.dumps(
        {"min_orders": min_orders, "since": since, "consent_only": consent_only,
         "pool_size": len(pool)}, ensure_ascii=False)
    winner = secrets.choice(pool) if pool else None
    with db.lock, db.connect() as c:
        did = c.execute(
            "INSERT INTO draws(title, criteria, customer_id) VALUES(?,?,?)",
            (title, criteria, winner["id"] if winner else None),
        ).lastrowid
    return {"draw_id": did, "pool_size": len(pool), "winner": winner}


def list_draws(db):
    with db.connect() as c:
        return [dict(r) for r in c.execute(
            "SELECT d.*, c.name, c.phone FROM draws d LEFT JOIN customers c ON c.id=d.customer_id "
            "ORDER BY d.id DESC LIMIT 100")]


def stats(db):
    with db.connect() as c:
        one = lambda sql: c.execute(sql).fetchone()[0]
        return {
            "orders_today": one("SELECT COUNT(*) FROM orders WHERE date(created_at)=date('now','localtime')"),
            "orders_new": one("SELECT COUNT(*) FROM orders WHERE status='جديد'"),
            "orders_total": one("SELECT COUNT(*) FROM orders"),
            "customers": one("SELECT COUNT(*) FROM customers"),
            "consented": one("SELECT COUNT(*) FROM customers WHERE consent=1"),
        }


# ------------------------------------------------------------------- الخادم
MIME = {".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
        ".js": "application/javascript; charset=utf-8", ".json": "application/json",
        ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json"}


class App:
    def __init__(self, db_path=DEFAULT_DB, admin_password=None):
        self.db = DB(db_path)
        self.secret = self.db.setting("secret", lambda: secrets.token_hex(32))
        self.new_password = None
        if admin_password:
            self.db.set_setting("admin_password", hash_password(admin_password))
        else:
            def make():
                self.new_password = secrets.token_urlsafe(9)
                return hash_password(self.new_password)
            self.db.setting("admin_password", make)

    def make_token(self):
        exp = str(int(time.time()) + SESSION_HOURS * 3600)
        sig = hmac.new(self.secret.encode(), exp.encode(), "sha256").hexdigest()
        return f"{exp}.{sig}"

    def valid_token(self, token):
        exp, _, sig = (token or "").partition(".")
        if not exp.isdigit() or int(exp) < time.time():
            return False
        good = hmac.new(self.secret.encode(), exp.encode(), "sha256").hexdigest()
        return hmac.compare_digest(good, sig)


def make_handler(app):
    db = app.db

    class Handler(BaseHTTPRequestHandler):
        server_version = "Zahrati/1.0"

        def log_message(self, fmt, *args):
            sys.stderr.write("%s - %s\n" % (self.log_date_time_string(), fmt % args))

        # ---------- أدوات الرد
        def send(self, code, body, ctype="application/json; charset=utf-8", headers=None):
            if isinstance(body, (dict, list)):
                body = json.dumps(body, ensure_ascii=False)
            if isinstance(body, str):
                body = body.encode()
            self.send_response(code)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Referrer-Policy", "same-origin")
            for k, v in (headers or {}).items():
                self.send_header(k, v)
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(body)

        def body_json(self):
            n = int(self.headers.get("Content-Length") or 0)
            if n > MAX_BODY:
                return None
            try:
                return json.loads(self.rfile.read(n) or b"{}")
            except (ValueError, UnicodeDecodeError):
                return None

        def is_admin(self):
            jar = cookies.SimpleCookie(self.headers.get("Cookie") or "")
            return "zs" in jar and app.valid_token(jar["zs"].value)

        def static(self, name):
            path = (STATIC_DIR / name).resolve()
            if STATIC_DIR.resolve() not in path.parents or not path.is_file():
                return self.send(404, {"error": "غير موجود"})
            self.send(200, path.read_bytes(), MIME.get(path.suffix, "application/octet-stream"))

        # ---------- GET
        def do_GET(self):
            url = urlparse(self.path)
            p, qs = url.path, {k: v[0] for k, v in parse_qs(url.query).items()}
            if p in ("/", "/index.html"):
                return self.static("index.html")
            if p in ("/admin", "/admin/"):
                return self.static("admin.html")
            if p.startswith("/static/"):
                return self.static(p[len("/static/"):])
            if p == "/manifest.webmanifest":
                return self.static("manifest.webmanifest")
            if p == "/sw.js":
                # يُقدَّم من الجذر حتى يغطي التطبيق كله
                return self.static("sw.js")
            if p == "/api/config":
                return self.send(200, {"shop": SHOP_NAME, "products": PRODUCTS,
                                       "occasions": OCCASIONS, "statuses": STATUSES,
                                       "points_per_order": POINTS_PER_ORDER,
                                       "country_code": COUNTRY_CODE,
                                       "has_whatsapp": bool(intl_phone(db.get_setting("wa_phone")))})
            if p.startswith("/api/admin/"):
                if not self.is_admin():
                    return self.send(401, {"error": "سجّل الدخول أولاً"})
                if p == "/api/admin/me":
                    return self.send(200, {"ok": True})
                if p == "/api/admin/stats":
                    return self.send(200, stats(db))
                if p == "/api/admin/orders":
                    return self.send(200, list_orders(db, qs.get("status"), qs.get("q")))
                if p == "/api/admin/customers":
                    return self.send(200, list_customers(db, qs.get("q")))
                if p == "/api/admin/draws":
                    return self.send(200, list_draws(db))
                if p == "/api/admin/settings":
                    last = db.get_setting("wa_last")
                    return self.send(200, {
                        "wa_phone": db.get_setting("wa_phone", ""),
                        "callmebot_set": bool(db.get_setting("callmebot_key")),
                        "last": json.loads(last) if last else None})
                if p == "/api/admin/eligible":
                    return self.send(200, eligible_customers(
                        db, int(qs.get("min_orders") or 1), qs.get("since") or None,
                        qs.get("consent_only", "1") == "1"))
                if p == "/api/admin/customers.csv":
                    buf = io.StringIO()
                    w = csv.writer(buf)
                    w.writerow(["الاسم", "الجوال", "البريد", "الميلاد", "موافق على المسابقات",
                                "النقاط", "عدد الطلبات", "آخر طلب", "تاريخ التسجيل"])
                    for r in list_customers(db):
                        w.writerow([r["name"], r["phone"], r["email"] or "", r["birthday"] or "",
                                    "نعم" if r["consent"] else "لا", r["points"],
                                    r["orders_count"], r["last_order"] or "", r["created_at"]])
                    # BOM حتى يفتح Excel العربية بشكل صحيح
                    return self.send(200, "﻿" + buf.getvalue(), "text/csv; charset=utf-8",
                                     {"Content-Disposition": 'attachment; filename="customers.csv"'})
            self.send(404, {"error": "غير موجود"})

        do_HEAD = do_GET

        # ---------- POST
        def do_POST(self):
            p = urlparse(self.path).path
            data = self.body_json()
            if data is None or not isinstance(data, dict):
                return self.send(400, {"error": "بيانات غير صالحة"})

            if p == "/api/orders":
                order, errors = validate_order(data)
                if errors:
                    return self.send(422, {"errors": errors})
                result = create_order(db, order)
                message = order_message(result["order_id"], order, result["points"])
                notify_owner_async(db, message)
                # رابط يفتح واتساب العميل برسالة جاهزة لرقم المتجر
                result["whatsapp_url"] = wa_link(db.get_setting("wa_phone"), message)
                return self.send(201, result)

            if p == "/api/login":
                stored = db.setting("admin_password", lambda: "")
                if stored and check_password(str(data.get("password", "")), stored):
                    token = app.make_token()
                    return self.send(200, {"ok": True}, headers={
                        "Set-Cookie": f"zs={token}; HttpOnly; SameSite=Strict; Path=/; "
                                      f"Max-Age={SESSION_HOURS * 3600}"})
                time.sleep(1)  # إبطاء محاولات التخمين
                return self.send(401, {"error": "كلمة المرور غير صحيحة"})

            if p == "/api/logout":
                return self.send(200, {"ok": True}, headers={
                    "Set-Cookie": "zs=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0"})

            if not p.startswith("/api/admin/"):
                return self.send(404, {"error": "غير موجود"})
            if not self.is_admin():
                return self.send(401, {"error": "سجّل الدخول أولاً"})

            m = re.fullmatch(r"/api/admin/orders/(\d+)/status", p)
            if m:
                status = data.get("status")
                if status not in STATUSES:
                    return self.send(422, {"error": "حالة غير معروفة"})
                with db.lock, db.connect() as c:
                    n = c.execute("UPDATE orders SET status=? WHERE id=?",
                                  (status, int(m.group(1)))).rowcount
                return self.send(200 if n else 404, {"ok": bool(n)})

            m = re.fullmatch(r"/api/admin/customers/(\d+)/points", p)
            if m:
                try:
                    delta = int(data.get("delta"))
                except (TypeError, ValueError):
                    return self.send(422, {"error": "قيمة النقاط غير صحيحة"})
                with db.lock, db.connect() as c:
                    n = c.execute("UPDATE customers SET points=MAX(0, points+?) WHERE id=?",
                                  (delta, int(m.group(1)))).rowcount
                return self.send(200 if n else 404, {"ok": bool(n)})

            if p == "/api/admin/draw":
                title = text(data.get("title"), 80) or "سحب"
                try:
                    min_orders = max(1, int(data.get("min_orders") or 1))
                except (TypeError, ValueError):
                    min_orders = 1
                since = text(data.get("since"), 10) or None
                if since and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", since):
                    return self.send(422, {"error": "تاريخ غير صحيح"})
                return self.send(200, run_draw(db, title, min_orders, since,
                                               data.get("consent_only", True) is not False))

            if p == "/api/admin/settings":
                wa = text(data.get("wa_phone"), 20)
                if wa and not intl_phone(wa):
                    return self.send(422, {"error": "رقم واتساب المتجر غير صحيح"})
                db.set_setting("wa_phone", wa)
                key = text(data.get("callmebot_key"), 60)
                if data.get("clear_key"):
                    db.set_setting("callmebot_key", "")
                elif key:  # فارغ = إبقاء المفتاح المحفوظ
                    db.set_setting("callmebot_key", key)
                return self.send(200, {"ok": True})

            if p == "/api/admin/whatsapp/test":
                ok, info = send_whatsapp(db, f"رسالة تجربة من {SHOP_NAME}: الإشعارات تعمل ✅")
                return self.send(200 if ok else 502, {"ok": ok, "info": info})

            if p == "/api/admin/password":
                new = str(data.get("password", ""))
                if len(new) < 8:
                    return self.send(422, {"error": "كلمة المرور 8 أحرف على الأقل"})
                db.set_setting("admin_password", hash_password(new))
                return self.send(200, {"ok": True})

            self.send(404, {"error": "غير موجود"})

    return Handler


def local_ip():
    import socket
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("10.255.255.255", 1))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except OSError:
        return "127.0.0.1"


def main(argv=None):
    ap = argparse.ArgumentParser(description="تطبيق طلبات زهرتي")
    ap.add_argument("--host", default=os.environ.get("ZAHRATI_HOST", "0.0.0.0"))
    ap.add_argument("--port", type=int, default=int(os.environ.get("ZAHRATI_PORT", "8000")))
    ap.add_argument("--db", default=os.environ.get("ZAHRATI_DB", str(DEFAULT_DB)))
    ap.add_argument("--set-password", help="تعيين كلمة مرور لوحة الإدارة")
    ap.add_argument("--open", action="store_true", help="فتح لوحة الإدارة في المتصفح تلقائياً")
    # في Pythonista (آيفون/آيباد) لا توجد سطر أوامر، فنفتح المتصفح تلقائياً
    args = ap.parse_args(argv if argv is not None else ([] if ON_IOS else None))
    if ON_IOS:
        args.open = True

    app = App(args.db, args.set_password or os.environ.get("ZAHRATI_ADMIN_PASSWORD"))
    try:
        server = ThreadingHTTPServer((args.host, args.port), make_handler(app))
    except OSError:
        print(f"\n  المنفذ {args.port} مستخدم: التطبيق يعمل غالباً في نافذة أخرى.")
        print(f"  افتح http://localhost:{args.port}/admin أو شغّله بمنفذ آخر: --port 8001\n")
        if args.open:
            webbrowser.open(f"http://localhost:{args.port}/admin")
        return
    if args.open:
        threading.Timer(0.8, webbrowser.open, [f"http://localhost:{args.port}/admin"]).start()
    ip = local_ip()
    print(f"\n  {SHOP_NAME} يعمل الآن")
    print(f"  على هذا الجهاز:     http://localhost:{args.port}")
    print(f"  من الجوال (نفس الواي فاي): http://{ip}:{args.port}")
    print(f"  لوحة الإدارة:        http://localhost:{args.port}/admin")
    if app.new_password:
        print(f"\n  كلمة مرور الإدارة (احفظها، تظهر مرة واحدة): {app.new_password}")
    print("\n  للإيقاف: Ctrl+C\n")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
