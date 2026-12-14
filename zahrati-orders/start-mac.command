#!/bin/bash
# تشغيل زهرتي على ماك: اضغط على هذا الملف مرتين
cd "$(dirname "$0")"
if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 is required: https://www.python.org/downloads/"
  read -r -p "Press Enter to close"
  exit 1
fi
python3 app.py --open
