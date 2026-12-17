#!/usr/bin/env bash
# Rebuilds artifact/index.html from the source pieces in artifact/src.
# page.html = markup + CSS; methodology.html is pasted into <div id="mathbox">;
# model.js (math), sources.js (SRC table), ui.js (rendering) go into one inline script.
set -euo pipefail
cd "$(dirname "$0")"
python3 - <<'PY'
src = "src/"
page = open(src + "page.html").read().replace('<div id="mathbox"></div>', open(src + "methodology.html").read())
js = open(src + "model.js").read() + "\n" + open(src + "sources.js").read() + "\n" + open(src + "ui.js").read()
open("index.html", "w").write(page + "<script>{\n" + js + "\n}</script>\n</body></html>\n")
print("built index.html")
PY
