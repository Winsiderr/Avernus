@echo off

echo Starting Backend...
start "FastAPI" cmd /k "python main.py"

timeout /t 3 >nul

echo Starting Frontend...
start "NextJS" cmd /k "npm.cmd run dev"
