@echo off
echo ===================================================
echo   Starting ADAL Housing Solutions Full-Stack App
echo ===================================================
echo.
start "ADAL Spring Boot Backend (Port 8080)" cmd /k "cd /d %~dp0backend && mvn spring-boot:run"
timeout /t 4 /nobreak >nul
start "ADAL Angular Frontend (Port 4200)" cmd /k "cd /d %~dp0frontend && npm start"
echo.
echo Backend API : http://localhost:8080/api/projects
echo H2 Console  : http://localhost:8080/h2-console
echo Web App     : http://localhost:4200
echo.
pause
