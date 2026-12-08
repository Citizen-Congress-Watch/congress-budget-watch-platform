#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

REACT_ROUTER_BASENAME=/ VITE_GQL_ENDPOINT=/api/graphql \
  VITE_DISCUSSIONS_ENABLED=true VITE_DISCUSSION_PREVIEW=true DISABLE_MKCERT=1 pnpm build

preview_dir=$(mktemp -d "${TMPDIR:-/tmp}/budget-web-preview.XXXXXX")
trap 'rm -rf "$preview_dir"' EXIT
cp deploy/preview/Dockerfile deploy/preview/nginx.conf "$preview_dir/"
cp -R build/client "$preview_dir/client"
gcloud run deploy budget-watch-web-dev --source "$preview_dir" \
  --project=ccw-tw --region=asia-east1 --port=8080 \
  --min-instances=0 --max-instances=2 --memory=256Mi --quiet
