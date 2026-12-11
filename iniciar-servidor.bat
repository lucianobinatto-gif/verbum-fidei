@echo off
chcp 65001 >nul
title Verbum Fidei — Portal de Pesquisa Católica
cd /d "%~dp0"

echo [Verbum Fidei] Iniciando servidor local em http://localhost:5173/index.html ...
start "" "http://localhost:5173/index.html"
python -m http.server 5173
