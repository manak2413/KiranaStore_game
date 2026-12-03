@echo off
cd /d "%~dp0"
echo Starting Manak Kirana Game at http://localhost:8000
start "Manak Kirana Game" http://localhost:8000
where py >nul 2>nul
if %errorlevel%==0 (
  py -m http.server 8000
) else (
  where python >nul 2>nul
  if %errorlevel%==0 (
    python -m http.server 8000
  ) else (
    echo Python was not found. Install Python or open index.html directly in Chrome/Edge.
    pause
  )
)
