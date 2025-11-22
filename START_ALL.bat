@echo off
echo.
echo ========================================
echo  TRENDYOL ORDER MANAGER - FULL STACK
echo ========================================
echo.
echo [1/2] Backend baslatiliyor (Port 3000)...
start "Backend Server" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul
echo.
echo [2/2] Frontend baslatiliyor (Port 5173)...
start "Frontend App" cmd /k "npm run dev"
echo.
echo ========================================
echo  SISTEM BASLATILDI!
echo ========================================
echo.
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:5173
echo.
echo Pencereler acildi. Bu pencereyi kapatabilirsiniz.
echo.
pause
