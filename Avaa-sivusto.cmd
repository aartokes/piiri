@echo off
cd /d "%~dp0"
where node >nul 2>nul
if %errorlevel% equ 0 (
    start "" http://127.0.0.1:4173
    node avaa.mjs
) else (
    echo Kaynnistetaan paikallinen palvelin: http://127.0.0.1:4173
    echo Sulje palvelin painamalla Ctrl+C tai sulkemalla tama ikkuna.
    start "" http://127.0.0.1:4173
    py -m http.server 4173 --bind 127.0.0.1 --directory source/dist
)
pause
