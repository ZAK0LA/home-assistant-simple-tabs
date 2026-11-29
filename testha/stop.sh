#!/usr/bin/env bash
# Stop the test Home Assistant. Finds it by PID from ps (pkill -f would also match the calling shell).
# stop.sh --pid only prints the PID (exit 1 if not running).
set -euo pipefail
H=${HA_TEST_DIR:-/workspaces/.simple-tabs-ha-test}
pid=$(ps -eo pid,comm,args | awk -v bin="$H/venv/bin/hass" '$2 ~ /^(hass|python)/ && index($0, bin " -c") {print $1; exit}')
if [[ ${1:-} == --pid ]]; then
  [[ -n $pid ]] && echo "$pid"
  [[ -n $pid ]]
  exit
fi
[[ -n $pid ]] || { echo "not running"; exit 0; }
kill "$pid"
for _ in $(seq 1 30); do
  kill -0 "$pid" 2>/dev/null || { echo "stopped pid $pid"; exit 0; }
  sleep 1
done
echo "pid $pid still running after 30 s" >&2
exit 1
