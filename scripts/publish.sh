#!/bin/sh
# Publishes dist/ to GitHub Pages: one normal commit on top of gh-pages, so
# every earlier version can be restored with `git revert`.
set -e
cd "$(dirname "$0")/.."
test -f dist/index.html
from=$(git rev-parse --short HEAD)
tmp=$(mktemp -d)
git fetch -q origin gh-pages
git worktree add -q --detach "$tmp" origin/gh-pages
trap 'git worktree remove --force "$tmp"' EXIT
git -C "$tmp" rm -rq .
cp -R dist/. "$tmp"/
git -C "$tmp" add -A
if git -C "$tmp" diff --cached --quiet; then echo "Nothing to publish"; exit 0; fi
git -C "$tmp" commit -qm "Publish $from"
git -C "$tmp" push -q origin HEAD:gh-pages
echo "Published $from"
