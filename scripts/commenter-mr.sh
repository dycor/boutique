#!/usr/bin/env bash
# Publie un fichier Markdown en commentaire de la merge request courante, via l'API GitLab.
# GITLAB_TOKEN : jeton de projet (portée api), variable CI masquée et protégée.
# CI_API_V4_URL, CI_PROJECT_ID, CI_MERGE_REQUEST_IID : fournies par GitLab.
set -euo pipefail

fichier="${1:?Usage : commenter-mr.sh <fichier.md>}"

curl --fail --silent --show-error \
  --request POST \
  --header "PRIVATE-TOKEN: ${GITLAB_TOKEN}" \
  --data-urlencode "body@${fichier}" \
  "${CI_API_V4_URL}/projects/${CI_PROJECT_ID}/merge_requests/${CI_MERGE_REQUEST_IID}/notes" \
  > /dev/null

echo "Revue publiée sur la merge request !${CI_MERGE_REQUEST_IID}"
