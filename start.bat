@echo off
echo.
echo   ⚡ ANIMEFIT — FORGE YOUR DESTINY ⚡
echo   Starting your fitness journey...
echo.

echo [1/2] Installing and starting backend...
cd backend
call npm install --silent
start "AnimeFit Backend" cmd /k "node server.js"
cd ..

echo [2/2] Installing and starting frontend...
cd frontend
call npm install --silent

echo.
echo   Backend:  http://localhost:5000
echo   Frontend: http://localhost:5173
echo.
timeout /t 3 /nobreak >nul
start "" "http://localhost:5173"
npm run dev
