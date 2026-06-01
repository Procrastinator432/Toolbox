@echo off
echo Baue die native Windows-App...
set PATH=C:\Users\brand\Documents\Antigravity\Toolbox\nodejs22_portable\node-v22.14.0-win-x64;%PATH%
npx tauri build
