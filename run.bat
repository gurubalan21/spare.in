@echo off
echo ==============================================
echo       SPARE.IN - DEVELOPMENT RUNNER
echo ==============================================
echo.
echo Starting the Backend Server on Port 5000...
start "Spare.in Backend" cmd /k "cd backend && npm run dev"

echo Starting the Frontend Server on Port 5173...
start "Spare.in Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo Both servers have been launched in separate windows!
echo Wait a few seconds for them to compile, then open:
echo http://localhost:5173
echo.
pause
