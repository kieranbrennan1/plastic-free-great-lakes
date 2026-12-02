#!/bin/bash
# Double-click to open the Plastic-Free Great Lakes Challenge in Chrome.
cd "$(dirname "$0")"
PORT=8790
if ! lsof -i :$PORT >/dev/null 2>&1; then
  nohup python3 -m http.server $PORT >/dev/null 2>&1 &
  sleep 1
fi
open -a "Google Chrome" "http://localhost:$PORT/" || open "http://localhost:$PORT/"
