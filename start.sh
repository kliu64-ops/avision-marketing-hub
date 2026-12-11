#!/bin/bash
cd "$(dirname "$0")"
echo "正在启动 AVISION HOME Marketing & Design System..."
python3 server.py "$@"
