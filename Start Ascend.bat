@echo off
title Ascend
cd /d "%~dp0"
echo Starting Ascend. Your browser opens in a few seconds.
echo Keep this window open while you use it. Close it to stop.
start "" /min powershell -NoProfile -Command "for($i=0;$i -lt 60;$i++){try{$null=Invoke-WebRequest http://localhost:3000/login -UseBasicParsing -TimeoutSec 20;Start-Process http://localhost:3000/learn;break}catch{Start-Sleep 1}}"
call npm run dev -- -p 3000
pause
