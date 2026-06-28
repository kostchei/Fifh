@echo off
REM One-time setup: installs MkDocs + plugins for the FifEd site.
cd /d "%~dp0"
echo Installing MkDocs and plugins...
echo.
python -m pip install -r requirements.txt
if errorlevel 1 (
  echo.
  echo "python" failed - trying the "py" launcher instead...
  py -m pip install -r requirements.txt
)
echo.
echo Done. You can close this window and run serve.bat.
pause
