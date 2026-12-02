#!/usr/bin/env bash
set -euo pipefail

OWNER="${GITHUB_OWNER:-shahronit}"
REPO="${GITHUB_REPO_NAME:-Ronit-Shah-Portfolio-1}"
TOKEN="${GITHUB_TOKEN:-${GH_TOKEN:-}}"

if [[ -z "$TOKEN" ]]; then
  echo "Missing GITHUB_TOKEN (or GH_TOKEN). Add a shahronit personal access token in Cursor Secrets, then export it here."
  echo "Required scopes: repo (classic) or create repository + push contents (fine-grained)."
  exit 1
fi

API="https://api.github.com"
AUTH="Authorization: Bearer ${TOKEN}"
ACCEPT="Accept: application/vnd.github+json"

status="$(curl -sS -o /dev/null -w "%{http_code}" -H "$AUTH" -H "$ACCEPT" "$API/repos/${OWNER}/${REPO}")"

if [[ "$status" == "404" ]]; then
  echo "Creating ${OWNER}/${REPO}…"
  curl -sS -f -X POST -H "$AUTH" -H "$ACCEPT" "$API/user/repos" \
    -d "{\"name\":\"${REPO}\",\"description\":\"Ronit N. Shah — Salesforce QA professional portfolio (Next.js).\",\"private\":false,\"auto_init\":false}" \
    >/dev/null
elif [[ "$status" == "200" ]]; then
  echo "Repository ${OWNER}/${REPO} already exists."
else
  echo "Unexpected GitHub API status ${status} for ${OWNER}/${REPO}."
  exit 1
fi

REMOTE_URL="https://x-access-token:${TOKEN}@github.com/${OWNER}/${REPO}.git"

if git remote get-url github >/dev/null 2>&1; then
  git remote set-url github "$REMOTE_URL"
else
  git remote add github "$REMOTE_URL"
fi

git push -u github main
echo "Pushed main to https://github.com/${OWNER}/${REPO}"