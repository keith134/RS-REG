@echo off
REM ============================================
REM Rover Scout Website Setup Script for Windows
REM ============================================

echo.
echo 🎖️  Rover Scout of the Philippines
echo Registration Website Setup
echo ============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Error: Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✓ Node.js found: 
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Error: npm is not installed!
    echo.
    pause
    exit /b 1
)

echo ✓ npm found: 
npm --version
echo.

REM Install dependencies
echo Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✓ Dependencies installed successfully!
echo.

REM Check if .env file exists
if not exist ".env" (
    echo.
    echo ⚠️  IMPORTANT: Configuration Required
    echo ============================================
    echo.
    echo The .env file has been created with default values.
    echo.
    echo You MUST edit it to add your Gmail credentials:
    echo.
    echo 1. Open the .env file in a text editor
    echo 2. Add your Gmail account details
    echo 3. Save the file
    echo.
    echo For detailed instructions, see README.md
    echo.
)

echo.
echo ✓ Setup Complete!
echo.
echo Next steps:
echo 1. Edit .env file with your Gmail credentials
echo 2. Run: npm start
echo 3. Open http://localhost:3000 in your browser
echo.
echo For help, see README.md
echo.
pause
