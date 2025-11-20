#!/bin/bash

echo "🏫 School Management System Setup"
echo "=================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js is installed: $(node --version)"

# Check if MongoDB is installed
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB is not installed. Please install MongoDB."
    echo "   Download from: https://www.mongodb.com/try/download/community"
    echo "   Or use MongoDB Atlas (cloud): https://www.mongodb.com/atlas"
fi

echo ""
echo "📦 Installing Backend Dependencies..."
cd backend
npm install

echo ""
echo "📦 Installing Frontend Dependencies..."
cd ../frontend
npm install

echo ""
echo "🔧 Setting up Environment Variables..."
cd ../backend
if [ ! -f .env ]; then
    cp env.example .env
    echo "✅ Created .env file from template"
    echo "⚠️  Please update .env file with your configuration"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "🚀 Setup Complete!"
echo ""
echo "To start the application:"
echo "1. Start MongoDB: mongod"
echo "2. Start Backend: cd backend && npm run dev"
echo "3. Start Frontend: cd frontend && npm start"
echo ""
echo "The application will be available at:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
echo ""
echo "Demo Credentials:"
echo "   Admin:   admin@school.com / password123"
echo "   Teacher: teacher@school.com / password123"
echo "   Student: student@school.com / password123"



