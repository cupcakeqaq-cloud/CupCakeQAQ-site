@echo off
title 自介网页 · 后台
cd /d "%~dp0"

rem ---- 找 node：先看 PATH，再看几个常见安装位置 ----
set "NODE="
for %%P in (node.exe) do if not defined NODE set "NODE=%%~$PATH:P"
if defined NODE goto :found
if exist "%ProgramFiles%\nodejs\node.exe" set "NODE=%ProgramFiles%\nodejs\node.exe"
if exist "%ProgramFiles(x86)%\nodejs\node.exe" set "NODE=%ProgramFiles(x86)%\nodejs\node.exe"
if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" set "NODE=%LOCALAPPDATA%\Programs\nodejs\node.exe"
if exist "%APPDATA%\nvm\node.exe" set "NODE=%APPDATA%\nvm\node.exe"
rem ---- DeepSeek Harness 自带的 Node（DSH 升级后 PATH 里的旧 Node 目录可能已经不存在）----
if not defined NODE if exist "%USERPROFILE%\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe" set "NODE=%USERPROFILE%\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"
if not defined NODE for /d %%D in ("%USERPROFILE%\.dsh\dsh-runtimes\*") do if exist "%%~fD\dependencies\node\bin\node.exe" set "NODE=%%~fD\dependencies\node\bin\node.exe"
rem ---- 其他常见位置：Volta / 项目自带 runtime\node.exe / nvm 版本目录 ----
if not defined NODE if exist "%LOCALAPPDATA%\Volta\bin\node.exe" set "NODE=%LOCALAPPDATA%\Volta\bin\node.exe"
if not defined NODE if exist "%~dp0runtime\node.exe" set "NODE=%~dp0runtime\node.exe"
if not defined NODE for /d %%D in ("%APPDATA%\nvm\v*") do if exist "%%~fD\node.exe" set "NODE=%%~fD\node.exe"
if defined NODE goto :found

echo.
echo   没找到 Node.js。去 https://nodejs.org 装一个，装完再双击本文件。
echo.
pause
exit /b 1

:found
rem ---- 已经在跑就别再起一个，直接开页面 ----
netstat -ano | findstr ":3000" | findstr "LISTENING" >nul
if not errorlevel 1 goto :running

echo 正在启动后台，3 秒后自动打开管理页面……
echo （关掉这个窗口 = 停掉后台）
echo.
start "" /min cmd /c "ping -n 3 127.0.0.1 >nul & start http://127.0.0.1:3000/admin/"
"%NODE%" server.js
echo.
echo 后台已停止。按任意键关窗口。
pause >nul
exit /b 0

:running
echo 后台已经在跑了，直接开页面。
start "" http://127.0.0.1:3000/admin/
exit /b 0