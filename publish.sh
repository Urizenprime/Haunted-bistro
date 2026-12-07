#!/usr/bin/env bash
# Ship a new version of Haunted Bistro to the website.
# usage: ./publish.sh /path/to/Haunted-Bistro-vN-name.html
# 1. copies the game to index.html and adds the app shell script (app.js) before </body>
# 2. bumps the cache version in sw.js, so players get "New version ready - restart to update"
# 3. commits and pushes; GitHub Pages updates the site a minute or two later
set -euo pipefail
src="${1:?usage: ./publish.sh /path/to/Haunted-Bistro-vN-name.html}"
cd "$(dirname "$0")"
[ -f "$src" ] || { echo "No such file: $src"; exit 1; }
ver=$(basename "$src" | sed -n 's/.*-v\([0-9][0-9]*\)-.*/\1/p'); ver=${ver:-x}
cp "$src" index.html
grep -q 'src="app.js"' index.html || python3 - <<'PY'
p='index.html';s=open(p,encoding='utf-8').read();i=s.rfind('</body>')
s=s[:i]+'<script src="app.js"></script>\n'+s[i:] if i>=0 else s+'\n<script src="app.js"></script>\n'
open(p,'w',encoding='utf-8').write(s)
PY
stamp=$(date +%Y%m%d%H%M)
python3 - "$ver" "$stamp" <<'PY2'
import sys,re;p='index.html';s=open(p,encoding='utf-8').read();tag='<meta name="hb-build" content="v%s-%s">'%(sys.argv[1],sys.argv[2])
s=re.sub(r'<meta name="hb-build"[^>]*>',tag,s) if 'name="hb-build"' in s else s.replace('<head>','<head>\n'+tag,1)
open(p,'w',encoding='utf-8').write(s)
PY2
sed -i.bak "s/^const CACHE = 'hb-[^']*';/const CACHE = 'hb-v${ver}-${stamp}';/" sw.js && rm -f sw.js.bak
grep -n "^const CACHE" sw.js
[ -n "${NO_PUSH:-}" ] && { echo "NO_PUSH set: files updated, nothing committed"; exit 0; }
git add -A
git commit -m "Publish $(basename "$src") (cache hb-v${ver}-${stamp})"
git push origin main
echo "Pushed. The site updates in a minute or two: https://urizenprime.github.io/Haunted-bistro/"
