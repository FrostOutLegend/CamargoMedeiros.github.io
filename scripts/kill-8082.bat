@echo off
setlocal enabledelayedexpansion
for /f "tokens=5" %%p in ('netstat -ano ^| findstr :8082 ^| findstr LISTENING') do (
  set PID=%%p
)
if not defined PID (
  echo Porta 8082 nao esta em uso.
  exit /b 0
)
echo Matando processo na porta 8082 (PID !PID!) ...
taskkill /PID !PID! /F

