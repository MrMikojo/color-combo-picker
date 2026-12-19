@echo off
cd /d "%~dp0"

:: Check if Node.js is installed
where node >nul 2>&1
if %ERRORLEVEL% equ 0 goto run_node

echo.
echo Node.js is not installed.
echo Please download and install it from https://nodejs.org/
echo Then run this tool again by double-clicking run.bat
echo.
pause
goto end

:run_node
node random_combo.js

:end
