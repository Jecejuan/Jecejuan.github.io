#!/usr/bin/env bash
# Push this folder to https://github.com/Jecejuan/Jecejuan.github.io
# Create that repository first (public, no README) at https://github.com/new
set -euo pipefail

USER="Jecejuan"
REPO="Jecejuan.github.io"
URL="https://jecejuan.github.io/"

cd "$(dirname "$0")"

if [ ! -d .git ]; then
  echo "No git repository here. Run: git init && git add -A && git commit -m 'Portfolio'"
  exit 1
fi

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "https://github.com/$USER/$REPO.git"
else
  git remote add origin "https://github.com/$USER/$REPO.git"
fi

git branch -M main

echo "Pushing to github.com/$USER/$REPO ..."
echo "When git asks for a password, paste a personal access token, not your account password."
echo

if git push -u origin main; then
  echo
  echo "Pushed. GitHub Pages builds automatically for a <username>.github.io repository."
  echo "Your site: $URL"
  echo "Build progress: https://github.com/$USER/$REPO/actions"
else
  echo
  echo "Push failed. The usual causes:"
  echo "  - the repository does not exist yet -> create it at https://github.com/new"
  echo "  - it must be named exactly $REPO and be public"
  echo "  - the password must be a personal access token with 'repo' scope"
  exit 1
fi
