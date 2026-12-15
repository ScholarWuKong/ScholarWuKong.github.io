@echo off
cd /d "%~dp0"
set "HUGO=D:\DeepSeek\.tools\hugo\hugo.exe"
if not exist "%HUGO%" set "HUGO=hugo"
"%HUGO%" server --bind 127.0.0.1 --port 1313 --disableFastRender --cacheDir "%~dp0.hugo-cache"
