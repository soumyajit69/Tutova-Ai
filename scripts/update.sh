#!/usr/bin/env bash
# After any change: checks the site, saves it to GitHub, and the live site updates by itself.
# Usage:  bash scripts/update.sh "what you changed"
set -e
python3 scripts/check-links.py
git add -A
git commit -m "${1:-Update website}" || { echo "Nothing to commit."; exit 0; }
git push
echo "Pushed. The live site updates in about a minute (watch the Actions tab on GitHub)."
