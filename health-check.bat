@echo off
echo 🏥 Health Check for SunaAI Lab Services
echo =======================================

set BASE_URL=http://localhost

echo ⏳ Waiting for services to be ready...
timeout /t 10 /nobreak >nul

echo.
echo 🔍 Health Checks:

echo -n Checking ProfAI (%BASE_URL%/proj/profai/healthz): 
curl -s -f "%BASE_URL%/proj/profai/healthz" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ OK
) else (
    echo ❌ FAILED
)

echo -n Checking M-Maze (%BASE_URL%/proj/m-maze/healthz): 
curl -s -f "%BASE_URL%/proj/m-maze/healthz" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ OK
) else (
    echo ❌ FAILED
)

echo.
echo 💬 Chat Endpoints:

echo -n Testing ProfAI chat (%BASE_URL%/proj/profai/v1/chat): 
curl -s -X POST "%BASE_URL%/proj/profai/v1/chat" -H "Content-Type: application/json" -d "{\"message\":\"test\"}" | findstr "Echo: test" >nul
if %errorlevel% equ 0 (
    echo ✅ OK
) else (
    echo ❌ FAILED
)

echo -n Testing M-Maze chat (%BASE_URL%/proj/m-maze/v1/chat): 
curl -s -X POST "%BASE_URL%/proj/m-maze/v1/chat" -H "Content-Type: application/json" -d "{\"message\":\"test\"}" | findstr "Echo: test" >nul
if %errorlevel% equ 0 (
    echo ✅ OK
) else (
    echo ❌ FAILED
)

echo.
echo 🎯 Health check complete!
echo.
echo Frontend should be available at: %BASE_URL%
echo Traefik dashboard at: %BASE_URL%:8080
echo.
pause
