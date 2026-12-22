#!/usr/bin/env bash
set -euo pipefail

REPOSITORY="kerrylbubb/nila-malayalam-learning"

gh auth status --hostname github.com >/dev/null
LOGIN="$(gh api user --jq .login)"
if [[ "$LOGIN" != "kerrylbubb" ]]; then
  printf 'Expected GitHub account kerrylbubb, but gh is logged in as %s.\n' "$LOGIN" >&2
  exit 1
fi

if gh repo view "$REPOSITORY" >/dev/null 2>&1; then
  printf 'Repository %s already exists; refusing to overwrite it.\n' "$REPOSITORY" >&2
  exit 1
fi

if [[ ! -d .git ]]; then
  git init --initial-branch=main
fi
if git remote get-url origin >/dev/null 2>&1; then
  printf 'This directory already has an origin remote; refusing to replace it.\n' >&2
  exit 1
fi

USER_ID="$(gh api user --jq .id)"
git add -- .
git -c user.name="$LOGIN" \
  -c user.email="${USER_ID}+${LOGIN}@users.noreply.github.com" \
  commit \
  -m "Publish Nila Malayalam learning app" \
  -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"

gh repo create "$REPOSITORY" --public --source=. --remote=origin --push
printf '{"source":{"branch":"main","path":"/"}}' \
  | gh api --method POST "repos/$REPOSITORY/pages" --input -

printf 'GitHub Pages site configured: https://kerrylbubb.github.io/nila-malayalam-learning/\n'
