#!/usr/bin/env bash
set -euo pipefail
python3 scripts/install_real_photos.py
npm install
npm run verify
npm run build
git add -A
if ! git diff --cached --quiet; then
  git commit -m "Add realistic recipes and licensed food photography"
fi
git push origin HEAD:main
echo "Published source to GitHub. Check Render deployment status."
