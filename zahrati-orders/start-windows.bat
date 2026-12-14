@echo off
chcp 65001 >nul
set PYTHONIOENCODING=utf-8
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  py -3 app.py --open
) else (
  where python >nul 2>nul
  if errorlevel 1 (
    echo Python 3 is required: https://www.python.org/downloads/
  ) else (
    python app.py --open
  )
)
pause
