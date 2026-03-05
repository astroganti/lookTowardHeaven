#!/bin/bash
# Simple HTTP server for testing Big Dipper Clock

PORT=8000

echo "Starting Big Dipper Clock web server..."
echo "Open your browser to: http://localhost:$PORT"
echo "Press Ctrl+C to stop the server"
echo ""

cd "$(dirname "$0")"
python3 -m http.server $PORT
