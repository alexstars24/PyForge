#!/bin/bash
set -e

DIR="$(cd "$(dirname "$0")" && pwd)"
PYTHON_BIN="$(command -v python3 || echo /usr/bin/python3)"
PORT=8765

is_pyforge_on_port() {
  curl -fsS --max-time 1 "http://127.0.0.1:$1/" 2>/dev/null | grep -q "PyForge"
}

port_in_use() {
  curl -sI --max-time 1 "http://127.0.0.1:$1/" >/dev/null 2>&1
}

if ! is_pyforge_on_port "$PORT"; then
  while port_in_use "$PORT" && [ "$PORT" -lt 8775 ]; do
    PORT=$((PORT + 1))
  done

  cd "$DIR"
  nohup "$PYTHON_BIN" -m http.server "$PORT" --bind 127.0.0.1 >/tmp/pyforge-server.log 2>&1 &

  for _ in $(seq 1 30); do
    if is_pyforge_on_port "$PORT"; then
      break
    fi
    sleep 0.1
  done
fi

URL="http://127.0.0.1:${PORT}/"
echo "PyForge is running at ${URL}"
open "$URL"
