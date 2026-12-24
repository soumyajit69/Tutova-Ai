#!/usr/bin/env bash
# One-time setup: sends this folder to your GitHub repository.
# Works with an empty repository AND with one that already has a starter README.
# Usage:  bash scripts/first-push.sh https://github.com/YOUR-NAME/YOUR-REPO.git
set -e
REMOTE="$1"
if [ -z "$REMOTE" ]; then
  echo "Usage: bash scripts/first-push.sh https://github.com/YOUR-NAME/YOUR-REPO.git"
  exit 1
fi
if ! git config user.email >/dev/null 2>&1 || ! git config user.name >/dev/null 2>&1; then
  echo "Git needs your name and email once. Run these two lines, then run this script again:"
  echo '  git config --global user.name  "Your Name"'
  echo '  git config --global user.email "you@example.com"'
  exit 1
fi
python3 scripts/check-links.py
[ -d .git ] || git init -b main
git add -A
git commit -m "Tutova website" || echo "Nothing new to commit."
git branch -M main
git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE"
# If the repository already holds something (for example a starter README), merge it in and keep our files.
if git fetch origin main 2>/dev/null; then
  git merge origin/main --allow-unrelated-histories -X ours --no-edit || true
fi
git push -u origin main
echo ""
echo "Pushed. Last step on GitHub: Settings > Pages > Build and deployment > Source: GitHub Actions."
