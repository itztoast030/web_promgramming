@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在啟動 JT8-3 本地伺服器：http://localhost:8766
echo 按 Ctrl+C 可關閉伺服器。
start "" "http://localhost:8766"
python -m http.server 8766
pause
