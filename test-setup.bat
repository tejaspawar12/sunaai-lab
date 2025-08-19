@echo off
echo 🧪 Testing SunaAI Lab Setup
echo ==============================

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not running. Please start Docker first.
    pause
    exit /b 1
)

echo ✅ Docker is running

REM Check if all required files exist
echo 📁 Checking required files...

set "missing_files="

if not exist "ops\docker-compose.yml" set "missing_files=1"
if not exist "ops\traefik\traefik.yml" set "missing_files=1"
if not exist "ops\traefik\dynamic.yml" set "missing_files=1"
if not exist "apps\web\Dockerfile" set "missing_files=1"
if not exist "apps\web\package.json" set "missing_files=1"
if not exist "services\profai-api\Dockerfile" set "missing_files=1"
if not exist "services\profai-api\app\main.py" set "missing_files=1"
if not exist "services\m-maze-api\Dockerfile" set "missing_files=1"
if not exist "services\m-maze-api\app\main.py" set "missing_files=1"

if defined missing_files (
    echo ❌ Some required files are missing
    pause
    exit /b 1
)

echo ✅ All required files exist
echo.
echo 🎉 Setup verification complete!
echo.
echo Next steps:
echo 1. Run 'make up' to start all services
echo 2. Open http://localhost in your browser
echo 3. Test the API endpoints with curl commands from README.md
echo.
echo To stop services: make down
echo To view logs: make logs
echo.
pause
