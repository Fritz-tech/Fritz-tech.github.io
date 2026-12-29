#!/bin/bash
# bash deploy.sh  ->  builds the site and puts it online (gh-pages branch)
set -e
cd "$(dirname "$0")"
npm run build
touch dist/.nojekyll
rm -f dist/media/placeholders/sample-ebook.pdf dist/media/placeholders/ebook-*.svg
root=$PWD
export GIT_DIR="$root/.git" GIT_INDEX_FILE="$root/.git/deploy-index"
rm -f "$GIT_INDEX_FILE"
(cd dist && git --work-tree=. add -A -f .)
tree=$(git write-tree)
rm -f "$GIT_INDEX_FILE"; unset GIT_INDEX_FILE
parent=$(git rev-parse -q --verify gh-pages || true)
commit=$(git commit-tree "$tree" ${parent:+-p $parent} -m "Publish site")
git update-ref refs/heads/gh-pages "$commit"
git push origin gh-pages
