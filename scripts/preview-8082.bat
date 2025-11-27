@echo off
setlocal
where node >nul 2>nul
if errorlevel 1 (
  echo [ERRO] Node.js nao encontrado. Instale em https://nodejs.org/ (LTS) e tente de novo.
  pause
  exit /b 1
)
echo Gerando build de producao...
npm run build || goto :error
echo Servindo dist em http://localhost:8082 ...
npx --yes serve -s dist -l 8082
goto :eof
:error
echo O build falhou. Veja os erros acima.
exit /b 1

