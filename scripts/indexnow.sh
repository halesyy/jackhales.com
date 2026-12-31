#!/bin/sh
# Tell IndexNow (Bing, Yandex and others; ChatGPT search leans on Bing) that
# pages changed, so they're re-crawled soon. No account needed: the key below is
# a public ownership token, served at https://jackhales.com/ee924f811b7eaa31400a7baf9f572a56.txt.
#
# Usage: scripts/indexnow.sh                 # every URL in the live sitemap
#        scripts/indexnow.sh <url> [<url>...] # just these
# Run it after a deploy that adds or changes public pages. Prints the HTTP status
# (200 or 202 means accepted).
set -eu
KEY="ee924f811b7eaa31400a7baf9f572a56"
HOST="jackhales.com"
if [ "$#" -gt 0 ]; then
  urls=$(printf '%s\n' "$@")
else
  urls=$(curl -fsS "https://$HOST/sitemap.xml" | grep -o '<loc>[^<]*</loc>' | sed 's#</*loc>##g')
fi
list=$(printf '%s\n' "$urls" | sed '/^$/d; s/.*/"&"/' | paste -sd, -)
body=$(printf '{"host":"%s","key":"%s","keyLocation":"https://%s/%s.txt","urlList":[%s]}' "$HOST" "$KEY" "$HOST" "$KEY" "$list")
echo "Sending $(printf '%s\n' "$urls" | sed '/^$/d' | wc -l | tr -d ' ') URLs to IndexNow"
curl -sS -o /dev/null -w "IndexNow HTTP %{http_code}\n" -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" --data "$body"
