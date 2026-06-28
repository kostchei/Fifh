@echo off
REM Starts the live preview of the FifEd site at http://127.0.0.1:8000
cd /d "%~dp0.."
echo Starting MkDocs preview at http://127.0.0.1:8000
echo Press Ctrl+C in this window to stop.
echo.
python -m mkdocs serve -f .mkdocs\mkdocs.yml
if errorlevel 1 (
  echo.
  echo "python" failed - trying the "py" launcher instead...
  py -m mkdocs serve -f .mkdocs\mkdocs.yml
)
pause
