#!/usr/bin/env bash
# Start the test Home Assistant in the background on port 8123 and wait until the API answers.
set -euo pipefail
H=${HA_TEST_DIR:-/workspaces/.simple-tabs-ha-test}
if pid=$("$(dirname "${BASH_SOURCE[0]}")/stop.sh" --pid); then
  echo "already running (pid $pid)"
  exit 0
fi
nohup "$H/venv/bin/hass" -c "$H/config" --skip-pip >"$H/ha.log" 2>&1 &
echo "started pid $!, log $H/ha.log"
for _ in $(seq 1 120); do
  code=$(curl -s -o /dev/null -w '%{http_code}' http://localhost:8123/api/ || true)
  [[ $code == 401 || $code == 200 ]] && { echo "up"; exit 0; }
  sleep 1
done
echo "not up after 120 s, see $H/ha.log" >&2
exit 1
