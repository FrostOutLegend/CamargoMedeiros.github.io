@echo off
setlocal
where node >nul 2>nul
if errorlevel 1 (
  echo [ERRO] Node.js nao encontrado. Instale em https://nodejs.org/ (LTS) e tente de novo.
  pause
  exit /b 1
)
echo Iniciando Parcel em http://localhost:8082 ...
npx --yes parcel index.html --port 8082 --open

