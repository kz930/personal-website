#!/bin/sh
# Compile app.jsx -> app.js (plain JavaScript) so visitors don't download Babel
# or compile anything in the browser.
# Run this after every edit to app.jsx:   ./build.sh
set -e
cd "$(dirname "$0")"
npx --yes esbuild@0.24.0 app.jsx --outfile=app.js --jsx=transform --target=es2018 --minify --log-level=warning
# bump the cache-busting version in index.html so browsers fetch the new file
v=$(date +%Y%m%d%H%M%S)
sed -i.bak -E "s/(styles\.css|app\.js)\?v=[0-9a-z]+/\1?v=$v/g" index.html && rm -f index.html.bak
echo "built app.js (v=$v)"
