@echo off
REM Economic Data Analysis Platform - Startup Script (Windows)

echo.
echo ================================
echo Economic Data Analysis Platform
echo ================================
echo.

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Docker is not running!
    echo Please start Docker Desktop and try again.
    pause
    exit /b 1
)

echo Docker is running...
echo.

REM Check if .env file exists
if not exist .env (
    echo Warning: .env file not found
    echo Creating .env file from example...
    
    if exist .env.example (
        copy .env.example .env >nul
        echo Created .env file successfully
        echo.
        echo Note: Using demo Alpha Vantage API key
        echo For better performance, get a free key at:
        echo https://www.alphavantage.co/support/#api-key
        echo.
    ) else (
        echo ERROR: .env.example not found
        pause
        exit /b 1
    )
)

echo Starting services...
echo.
echo This will start:
echo   - MongoDB (Database)
echo   - Backend API (Port 5000)
echo   - Frontend (Port 3000)
echo.
echo Press Ctrl+C to stop all services
echo.
echo ================================
echo.

REM Start Docker Compose
docker-compose up --build

echo.
echo Stopping services...
docker-compose down
echo All services stopped.
pause

