#!/bin/bash

# Economic Data Analysis Platform - Startup Script

echo "🚀 Economic Data Analysis Platform"
echo "===================================="
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Error: Docker is not running!"
    echo "   Please start Docker Desktop and try again."
    exit 1
fi

echo "✅ Docker is running"
echo ""

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  Warning: .env file not found"
    echo "   Using .env.example as template..."
    
    if [ -f .env.example ]; then
        cp .env.example .env
        echo "✅ Created .env file from example"
        echo ""
        echo "📝 Note: Using demo Alpha Vantage API key"
        echo "   For better performance, get a free key at:"
        echo "   https://www.alphavantage.co/support/#api-key"
        echo ""
    else
        echo "❌ Error: .env.example not found"
        exit 1
    fi
fi

echo "🔧 Starting services..."
echo ""
echo "This will start:"
echo "  - MongoDB (Database)"
echo "  - Backend API (Port 5000)"
echo "  - Frontend (Port 3000)"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Start Docker Compose
docker-compose up --build

# Cleanup on exit
trap 'echo ""; echo "🛑 Stopping services..."; docker-compose down; echo "✅ All services stopped"' EXIT

