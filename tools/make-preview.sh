#!/usr/bin/env bash
# Builds ONE self-contained HTML file (images + code inlined) that can be published as a
# Claude artifact or opened anywhere:  bash tools/make-preview.sh  ->  chekbroo-preview.html
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT"
[ -d node_modules ] || npm install --no-audit --no-fund
T="$ROOT/.preview-build"; rm -rf "$T"; mkdir "$T"
for f in src public index.html package.json vite.config.js postcss.config.js; do cp -r "$f" "$T/"; done
ln -s "$ROOT/node_modules" "$T/node_modules"
cd "$T"; mkdir src/pimg && cp -r public/projects/* src/pimg/ && rm -rf public/projects
# shrink photos for the preview only (keeps the single file under the 16 MB artifact limit; the zip/production keep originals)
python3 - <<'PYC'
import glob
try:
    from PIL import Image
except ImportError:
    print("Pillow not found - images left at full size (preview may be too big to publish)"); raise SystemExit
for f in glob.glob('src/pimg/*/*.jpg'):
    im=Image.open(f).convert('RGB')
    if im.width>640: im=im.resize((640,round(im.height*640/im.width)),Image.LANCZOS)
    im.save(f,'JPEG',quality=70,optimize=True)
PYC
python3 - <<'EOF'
import re
j=open('src/projects.js',encoding='utf8').read()
# every "const X = f => `/projects/<folder>/${f}`" helper becomes an inlined-image lookup
folders=re.findall(r"const (\w+) = f => `/projects/([\w-]+)/\$\{f\}`;",j)
j=re.sub(r"const \w+ = f => `/projects/[\w-]+/\$\{f\}`;\n?","",j)
helpers="const IMG = import.meta.glob('./pimg/*/*',{eager:true,query:'?url',import:'default'});\n"+"".join(f"const {n} = f => IMG['./pimg/{d}/'+f];\n" for n,d in folders)
j=j.replace("export const CATEGORIES",helpers+"\nexport const CATEGORIES",1)
open('src/projects.js','w',encoding='utf8').write(j)
c=open('src/styles.css',encoding='utf8').read(); c=re.sub(r"@import '@fontsource[^;]*;\n","",c); open('src/styles.css','w',encoding='utf8').write(c)
h=open('index.html',encoding='utf8').read()
h=h.replace('<link rel="icon" href="/favicon.svg" type="image/svg+xml">','<link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;800&family=Instrument+Serif:ital@0;1&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">')
h=h.replace('<meta name="theme-color"','<meta name="claude:search" content="Portfolio website for CHEKBROO, a multidisciplinary creative designer, with an EN and UZ language switcher: oversized animated wordmark with a rotating 3D ring object, count-up stats, a filterable Selected Works wall of tilting, brand-coloured project cards with a self-drawing line, and brand and social media case studies with animated logo reveals, Reels cover and carousel post galleries and a full-screen image viewer. Black and off-white with vermilion, green and blue accents.">\n<meta name="theme-color"')
open('index.html','w',encoding='utf8').write(h)
v=open('vite.config.js').read().replace("build:{","build:{assetsInlineLimit:50000000,cssCodeSplit:false,"); open('vite.config.js','w').write(v)
EOF
npx vite build 2>&1 | tail -1
python3 - <<'EOF'
import re,glob
h=open('dist/index.html',encoding='utf8').read()
css=open(glob.glob('dist/assets/*.css')[0],encoding='utf8').read()
js=open(glob.glob('dist/assets/*.js')[0],encoding='utf8').read().replace('</script','<\\/script')
h=re.sub(r'<link rel="stylesheet"[^>]*>','',h);h=re.sub(r'<script type="module"[^>]*></script>','',h)
h=h.replace('</head>','<style>'+css+'</style>\n</head>').replace('</body>','<script type="module">'+js+'</script>\n</body>')
open('../chekbroo-preview.html','w',encoding='utf8').write(h)
EOF
cd "$ROOT"; rm -rf "$T"; echo "OK -> $ROOT/chekbroo-preview.html"
