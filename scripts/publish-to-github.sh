#!/usr/bin/env bash
set -euo pipefail

if [[ ! -f package.json || ! -d .git ]]; then
  echo "ERROR: Run inside the root of the GitHub Codespaces repository after extracting the ZIP." >&2
  exit 1
fi

echo "[1/4] Checking local project data and page files"
node scripts/verify-project.mjs

echo "[2/4] Installing dependencies"
npm install --no-audit --no-fund

echo "[3/4] Building the production application"
npm run build

echo "[4/4] Committing and pushing source files"
git add -A
if git diff --cached --quiet; then
  echo "No new changes to commit."
else
  git commit -m "Add Saffron and Sage React recipe discovery prototype"
fi
# Push the currently checked-out branch to main in the configured repository.
git push origin HEAD:main

echo "DONE: Project uploaded to GitHub. Next: deploy the public repository as a Render Static Site."
