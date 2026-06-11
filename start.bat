@echo off
REM ============================================
REM Rover Scout Website Startup Script
REM ============================================

echo.
echo 🎖️  Starting Rover Scout Registration Server...
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo ❌ Dependencies not installed!
    echo.
    echo Please run setup.bat first
    echo.
    pause
    exit /b 1
)

REM Check if .env file exists
if not exist ".env" (
    echo ⚠️  Warning: .env file not found
    echo Please create it with your Gmail credentials
    echo.
)

echo ✓ Starting server on http://localhost:3000
echo.
echo Registration Form: http://localhost:3000
echo Admin Dashboard:   http://localhost:3000/admin.html
echo.
echo Press Ctrl+C to stop the server
echo.

call npm start
