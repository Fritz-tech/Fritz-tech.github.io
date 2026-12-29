#!/bin/bash
# bash deploy.sh  ->  builds the site and puts it online (gh-pages branch)
set -e
cd "$(dirname "$0")"
npm run build
touch dist/.nojekyll
rm -f dist/media/placeholders/sample-ebook.pdf dist/media/placeholders/ebook-*.svg
tree=$(GIT_INDEX_FILE=.git/deploy-index bash -c 'rm -f .git/deploy-index; git --work-tree=dist add -A -f . && git write-tree')
parent=$(git rev-parse -q --verify gh-pages || true)
commit=$(git commit-tree "$tree" ${parent:+-p $parent} -m "Publish site")
git update-ref refs/heads/gh-pages "$commit"
git push origin gh-pages
