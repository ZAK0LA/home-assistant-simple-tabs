#!/usr/bin/env bash
# Install the test Home Assistant into $HA_TEST_DIR (default /workspaces/.simple-tabs-ha-test):
# venv with homeassistant, the requirements of the integrations in configuration.yaml
# (so hass can run with --skip-pip), Playwright and Chromium (no root needed).
# Usage: setup.sh [HA_VERSION]   (default 2026.11.2)
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
H=${HA_TEST_DIR:-/workspaces/.simple-tabs-ha-test}
VER=${1:-2026.11.2}
mkdir -p "$H/config/www" "$H/shots"

[[ -x $H/venv/bin/python ]] || python3 -m venv "$H/venv"
PY=$H/venv/bin/python
"$PY" -m pip install -q --upgrade pip wheel
"$PY" -m pip install -q "homeassistant==$VER"

# requirements of the configured integrations, of those HA always loads (bootstrap sets)
# and of their dependencies, from their manifests
mapfile -t reqs < <("$PY" -I - "$HERE/configuration.yaml" <<'EOF'
import json, pathlib, sys, yaml
import homeassistant.bootstrap as boot
import homeassistant.components as comps
root = pathlib.Path(comps.__path__[0])
class L(yaml.SafeLoader): pass
L.add_multi_constructor("!", lambda l, s, n: None)
cfg = yaml.load(open(sys.argv[1]), Loader=L)
always = boot.DEFAULT_INTEGRATIONS | boot.CORE_INTEGRATIONS | boot.LOGGING_AND_HTTP_DEPS_INTEGRATIONS
todo, seen, reqs = [d for d in cfg if d != "homeassistant"] + sorted(always), set(), set()
while todo:
    d = todo.pop()
    if d in seen or not (root / d / "manifest.json").exists():
        continue
    seen.add(d)
    m = json.loads((root / d / "manifest.json").read_text())
    reqs.update(m.get("requirements", []))
    todo += m.get("dependencies", []) + m.get("after_dependencies", [])
print("\n".join(sorted(reqs)))
EOF
)
if ((${#reqs[@]})); then
  echo "integration requirements: ${reqs[*]}"
  "$PY" -m pip install -q "${reqs[@]}"
fi

"$PY" -m pip install -q playwright
"$H/venv/bin/playwright" install chromium

# Chromium's system libraries without root: apt lists in our own dir, apt-get download, dpkg -x.
# shot.py puts $H/libs/root/usr/lib/x86_64-linux-gnu on LD_LIBRARY_PATH.
L=$H/libs
mkdir -p "$L/apt/lists/partial" "$L/apt/cache/archives/partial" "$L/debs" "$L/root"
APT=(-o "Dir::State::Lists=$L/apt/lists" -o "Dir::Cache=$L/apt/cache" -o Debug::NoLocking=1 -o "APT::Sandbox::User=$(id -un)")
apt-get "${APT[@]}" -qq update
(cd "$L/debs" && apt-get "${APT[@]}" -qq download \
  libatk1.0-0t64 libatk-bridge2.0-0t64 libatspi2.0-0t64 libxcomposite1 libxdamage1 libxfixes3 \
  libxrandr2 libxi6 libgbm1 libdrm2 libwayland-server0 libxkbcommon0 libasound2t64)
for d in "$L"/debs/*.deb; do dpkg -x "$d" "$L/root"; done
shell=$(ls -d ~/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64 | tail -n 1)/chrome-headless-shell
if LD_LIBRARY_PATH=$L/root/usr/lib/x86_64-linux-gnu ldd "$shell" | grep "not found"; then
  echo "chromium still misses libraries (above): add their packages to setup.sh" >&2
  exit 1
fi

[[ -f $H/config/configuration.yaml ]] || cp "$HERE/configuration.yaml" "$H/config/configuration.yaml"
echo "ready: $H (HA $("$H/venv/bin/hass" --version))"
