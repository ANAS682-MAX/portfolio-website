@echo off
echo 🏫 School Management System Setup
echo ==================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    echo    Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js is installed
node --version

REM Check if MongoDB is installed
mongod --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ⚠️  MongoDB is not installed. Please install MongoDB.
    echo    Download from: https://www.mongodb.com/try/download/community
    echo    Or use MongoDB Atlas (cloud): https://www.mongodb.com/atlas
)

echo.
echo 📦 Installing Backend Dependencies...
cd backend
call npm install

echo.
echo 📦 Installing Frontend Dependencies...
cd ..\frontend
call npm install

echo.
echo 🔧 Setting up Environment Variables...
cd ..\backend
if not exist .env (
    copy env.example .env
    echo ✅ Created .env file from template
    echo ⚠️  Please update .env file with your configuration
) else (
    echo ✅ .env file already exists
)

echo.
echo 🚀 Setup Complete!
echo.
echo To start the application:
echo 1. Start MongoDB: mongod
echo 2. Start Backend: cd backend ^&^& npm run dev
echo 3. Start Frontend: cd frontend ^&^& npm start
echo.
echo The application will be available at:
echo    Frontend: http://localhost:3000
echo    Backend:  http://localhost:5000
echo.
echo Demo Credentials:
echo    Admin:   admin@school.com / password123
echo    Teacher: teacher@school.com / password123
echo    Student: student@school.com / password123

pause



