#!/bin/bash
pkill -f 'Xvfb :9''9' 2>/dev/null; pkill -f 'electron \.' 2>/dev/null; sleep 1
rm -f /tmp/.X99-lock
Xvfb :99 -screen 0 1920x1080x24 > /tmp/xvfb.log 2>&1 &
sleep 2
export DISPLAY=:99
xsetroot -solid "#05070d" 2>/dev/null
cd ~/workspace/skinwalker-live
./node_modules/.bin/electron . --no-sandbox --disable-dev-shm-usage --remote-debugging-port=9222 > /tmp/electron.log 2>&1 &
echo "launched, waiting for CDP..."
for i in $(seq 1 30); do
  sleep 1
  if curl -s http://localhost:9222/json/list > /tmp/cdp.json 2>/dev/null; then echo "CDP up after ${i}s"; break; fi
done
python3 -c "import json; d=json.load(open('/tmp/cdp.json')); print([(t['type'], t.get('title')) for t in d])" 2>&1 | head -2
ffmpeg -y -v error -f x11grab -video_size 1920x1080 -i :99 -frames:v 1 /tmp/shot1.png && echo "screenshot ok"
tail -4 /tmp/electron.log
