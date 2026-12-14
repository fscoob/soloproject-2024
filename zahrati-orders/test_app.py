"""اختبارات تطبيق زهرتي: python3 -m unittest -v"""

import json
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from http.server import ThreadingHTTPServer
from pathlib import Path

import app as zapp


class AppTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.app = zapp.App(Path(cls.tmp.name) / "t.db", admin_password="secret-pass")
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), zapp.make_handler(cls.app))
        cls.base = f"http://127.0.0.1:{cls.server.server_address[1]}"
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.tmp.cleanup()

    def req(self, path, body=None, cookie=None):
        data = json.dumps(body).encode() if body is not None else None
        r = urllib.request.Request(self.base + path, data=data, method="POST" if data else "GET")
        r.add_header("Content-Type", "application/json")
        if cookie:
            r.add_header("Cookie", cookie)
        try:
            with urllib.request.urlopen(r) as resp:
                raw = resp.read().decode("utf-8-sig")
                return resp.status, resp.headers, raw
        except urllib.error.HTTPError as e:
            return e.code, e.headers, e.read().decode()

    def login(self):
        code, headers, _ = self.req("/api/login", {"password": "secret-pass"})
        self.assertEqual(code, 200)
        return headers["Set-Cookie"].split(";")[0]

    def order(self, **kw):
        body = {"name": "سارة", "phone": "0501234567", "product": "باقة جوري", "quantity": 2,
                "consent": True, **kw}
        return self.req("/api/orders", body)

    def test_pages_served(self):
        for path in ("/", "/admin", "/static/style.css", "/manifest.webmanifest"):
            code, _, _ = self.req(path)
            self.assertEqual(code, 200, path)

    def test_static_traversal_blocked(self):
        code, _, _ = self.req("/static/../app.py")
        self.assertEqual(code, 404)

    def test_order_validation(self):
        code, _, raw = self.req("/api/orders", {"name": "", "phone": "12", "product": "x"})
        self.assertEqual(code, 422)
        self.assertEqual(len(json.loads(raw)["errors"]), 3)

    def test_order_adds_points_and_reuses_customer(self):
        phone = "٠٥٥٥٥٥٥٥٥٥"  # أرقام عربية تتحول تلقائياً
        code, _, raw = self.order(phone=phone)
        self.assertEqual(code, 201)
        self.assertEqual(json.loads(raw)["points"], zapp.POINTS_PER_ORDER)
        code, _, raw = self.order(phone="0555555555", consent=False)
        self.assertEqual(json.loads(raw)["points"], 2 * zapp.POINTS_PER_ORDER)
        cookie = self.login()
        _, _, raw = self.req("/api/admin/customers?q=0555555555", cookie=cookie)
        rows = json.loads(raw)
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]["orders_count"], 2)
        self.assertEqual(rows[0]["consent"], 1)  # الموافقة السابقة لا تُلغى بطلب لاحق

    def test_admin_requires_login(self):
        code, _, _ = self.req("/api/admin/orders")
        self.assertEqual(code, 401)
        code, _, _ = self.req("/api/login", {"password": "wrong"})
        self.assertEqual(code, 401)
        code, _, _ = self.req("/api/admin/orders", cookie="zs=123.abc")
        self.assertEqual(code, 401)

    def test_status_points_draw_and_csv(self):
        _, _, raw = self.order(phone="0599999999", name="ريم")
        oid = json.loads(raw)["order_id"]
        cookie = self.login()
        code, _, _ = self.req(f"/api/admin/orders/{oid}/status", {"status": "تم التوصيل"}, cookie)
        self.assertEqual(code, 200)
        code, _, _ = self.req(f"/api/admin/orders/{oid}/status", {"status": "طائر"}, cookie)
        self.assertEqual(code, 422)
        _, _, raw = self.req("/api/admin/customers?q=0599999999", cookie=cookie)
        cid = json.loads(raw)[0]["id"]
        self.req(f"/api/admin/customers/{cid}/points", {"delta": -1000}, cookie)
        _, _, raw = self.req("/api/admin/customers?q=0599999999", cookie=cookie)
        self.assertEqual(json.loads(raw)[0]["points"], 0)  # لا تنزل تحت الصفر
        code, _, raw = self.req("/api/admin/draw", {"title": "تجربة", "min_orders": 1}, cookie)
        res = json.loads(raw)
        self.assertEqual(code, 200)
        self.assertGreaterEqual(res["pool_size"], 1)
        self.assertIsNotNone(res["winner"])
        _, _, raw = self.req("/api/admin/draw", {"title": "مستحيل", "min_orders": 999}, cookie)
        self.assertIsNone(json.loads(raw)["winner"])
        code, headers, raw = self.req("/api/admin/customers.csv", cookie=cookie)
        self.assertEqual(code, 200)
        self.assertIn("text/csv", headers["Content-Type"])
        self.assertIn("ريم", raw)

    def test_injection_is_stored_as_text(self):
        evil = "x'); DROP TABLE customers;--"
        code, _, _ = self.order(name=evil, phone="0511111111")
        self.assertEqual(code, 201)
        cookie = self.login()
        _, _, raw = self.req("/api/admin/customers?q=0511111111", cookie=cookie)
        self.assertEqual(json.loads(raw)[0]["name"], evil)


class WhatsAppTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.db = zapp.DB(Path(self.tmp.name) / "w.db")
        self.sent = []
        self.reply = "Message queued"

        class FakeResp:
            status = 200
            def __init__(s, body): s.body = body
            def read(s, n=-1): return s.body.encode()
            def __enter__(s): return s
            def __exit__(s, *a): return False

        def fake_urlopen(url, timeout=None):
            self.sent.append(url)
            return FakeResp(self.reply)

        self._orig = zapp.urlopen
        zapp.urlopen = fake_urlopen

    def tearDown(self):
        zapp.urlopen = self._orig
        self.tmp.cleanup()

    def test_intl_phone(self):
        self.assertEqual(zapp.intl_phone("0501234567"), "966501234567")
        self.assertEqual(zapp.intl_phone("+966 50 123 4567"), "966501234567")
        self.assertEqual(zapp.intl_phone("00971501234567"), "971501234567")
        self.assertEqual(zapp.intl_phone("٠٥٠١٢٣٤٥٦٧"), "966501234567")
        self.assertIsNone(zapp.intl_phone("123"))

    def test_not_configured_sends_nothing(self):
        ok, info = zapp.send_whatsapp(self.db, "x")
        self.assertFalse(ok)
        self.assertEqual(self.sent, [])

    def test_sends_encoded_message_to_owner(self):
        self.db.set_setting("wa_phone", "0501234567")
        self.db.set_setting("callmebot_key", "12345")
        order = {"name": "سارة & ريم", "phone": "0555555555", "product": "باقة جوري", "quantity": 2,
                 "card_message": "مبروك"}
        msg = zapp.order_message(7, order, points=20)
        ok, _ = zapp.send_whatsapp(self.db, msg)
        self.assertTrue(ok)
        url = self.sent[0]
        self.assertTrue(url.startswith(zapp.CALLMEBOT_URL + "?phone=966501234567&"))
        self.assertIn("apikey=12345", url)
        self.assertNotIn("&ريم", url)  # النص مُرمَّز فلا يكسر الرابط
        last = json.loads(self.db.get_setting("wa_last"))
        self.assertTrue(last["ok"])

    def test_service_error_is_reported(self):
        self.db.set_setting("wa_phone", "0501234567")
        self.db.set_setting("callmebot_key", "bad")
        self.reply = "APIKey is invalid. Error"
        ok, info = zapp.send_whatsapp(self.db, "x")
        self.assertFalse(ok)
        self.assertIn("رفضت", info)

    def test_wa_link(self):
        link = zapp.wa_link("0501234567", "طلب 1")
        self.assertTrue(link.startswith("https://wa.me/966501234567?text="))
        self.assertIsNone(zapp.wa_link("", "x"))


class WhatsAppHttpTest(AppTest):
    """طلب عبر الخادم: يرجع رابط واتساب ويُرسل إشعار للمتجر."""

    def test_order_returns_link_and_notifies(self):
        sent = []
        orig = zapp.urlopen

        class R:
            status = 200
            def read(s, n=-1): return b"ok"
            def __enter__(s): return s
            def __exit__(s, *a): return False

        zapp.urlopen = lambda url, timeout=None: (sent.append(url), R())[1]
        try:
            cookie = self.login()
            code, _, _ = self.req("/api/admin/settings", {"wa_phone": "12"}, cookie)
            self.assertEqual(code, 422)
            self.req("/api/admin/settings", {"wa_phone": "0501234567", "callmebot_key": "k1"}, cookie)
            _, _, raw = self.req("/api/admin/settings", cookie=cookie)
            s = json.loads(raw)
            self.assertEqual(s["wa_phone"], "0501234567")
            self.assertTrue(s["callmebot_set"])
            self.assertNotIn("k1", raw)  # المفتاح لا يُعرض أبداً
            code, _, raw = self.order(phone="0577777777")
            self.assertEqual(code, 201)
            self.assertTrue(json.loads(raw)["whatsapp_url"].startswith("https://wa.me/966501234567?text="))
            for _ in range(50):
                if sent:
                    break
                threading.Event().wait(0.05)
            self.assertEqual(len(sent), 1)
            code, _, raw = self.req("/api/admin/whatsapp/test", {}, cookie)
            self.assertEqual(code, 200)
            self.req("/api/admin/settings", {"wa_phone": "0501234567", "clear_key": True}, cookie)
            _, _, raw = self.req("/api/admin/settings", cookie=cookie)
            self.assertFalse(json.loads(raw)["callmebot_set"])
        finally:
            zapp.urlopen = orig


if __name__ == "__main__":
    unittest.main()
