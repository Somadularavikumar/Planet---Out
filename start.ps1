# AnimeFit Startup Script
Write-Host ""
Write-Host "  ⚡ ANIMEFIT — FORGE YOUR DESTINY ⚡" -ForegroundColor Magenta
Write-Host "  Starting your fitness power-up..." -ForegroundColor Cyan
Write-Host ""

# Install backend dependencies
Write-Host "[1/3] Installing backend dependencies..." -ForegroundColor Yellow
Set-Location backend
npm install --silent
if (-not $?) { Write-Host "Backend install failed!" -ForegroundColor Red; exit 1 }

# Install frontend dependencies
Write-Host "[2/3] Installing frontend dependencies..." -ForegroundColor Yellow
Set-Location ..\frontend
npm install --silent
if (-not $?) { Write-Host "Frontend install failed!" -ForegroundColor Red; exit 1 }

Set-Location ..

# Start backend in background
Write-Host "[3/3] Launching servers..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; node server.js" -WindowStyle Normal

# Small wait for backend to init
Start-Sleep -Seconds 2

# Start frontend
Write-Host ""
Write-Host "  Backend: http://localhost:5000" -ForegroundColor Green
Write-Host "  Frontend: http://localhost:5173" -ForegroundColor Green
Write-Host ""
Write-Host "  Opening app in browser..." -ForegroundColor Cyan
Start-Sleep -Seconds 1
Start-Process "http://localhost:5173"

# Start frontend in this window
Set-Location frontend
npm run dev
