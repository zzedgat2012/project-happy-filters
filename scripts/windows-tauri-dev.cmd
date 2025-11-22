@echo off
setlocal
echo Activating Visual Studio Developer Command Prompt (x64)...
call "C:\Program Files\Microsoft Visual Studio\18\Community\Common7\Tools\VsDevCmd.bat" -startdir=none -arch=x64 -host_arch=x64 || exit /b 1
pushd "%~dp0.." || exit /b 1
echo Starting Tauri dev server for Windows target...
npm run tauri -- dev --target x86_64-pc-windows-msvc
set EXIT_CODE=%ERRORLEVEL%
popd
exit /b %EXIT_CODE%
