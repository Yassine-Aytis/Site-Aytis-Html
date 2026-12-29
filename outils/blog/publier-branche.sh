#!/usr/bin/env bash
# Copie le dossier public dans une branche dédiée, lue par Hostinger.
#   publier-branche.sh dist deploiement
# L'historique de la branche est conservé (aucun push forcé) : chaque publication est un commit annulable.
set -euo pipefail

dossier=$(cd "$1" && pwd)
branche=$2
for f in index.html contact.html blog.html 404.html sitemap.xml .htaccess; do
  [ -s "$dossier/$f" ] || { echo "Dossier public incomplet : $f manque. Rien n'est publié." >&2; exit 1; }
done

source=$(git rev-parse --short HEAD)
travail=$(mktemp -d)
trap 'git worktree remove --force "$travail" >/dev/null 2>&1 || true' EXIT

etat=0
git ls-remote --exit-code --heads origin "$branche" >/dev/null || etat=$?
case $etat in
  0) git fetch --quiet origin "$branche"; git worktree add --quiet --detach "$travail" FETCH_HEAD ;;
  2) git worktree add --quiet --detach "$travail"; git -C "$travail" checkout --quiet --orphan "premiere-publication" ;;
  *) echo "Dépôt distant injoignable. Rien n'est publié." >&2; exit 1 ;;
esac

cd "$travail"
git rm -rfq --ignore-unmatch .
cp -a "$dossier/." .
git add --all --force
if git rev-parse --verify --quiet HEAD >/dev/null && git diff --cached --quiet; then
  echo "Aucun changement public."
  exit 0
fi
git commit --quiet -m "Publication depuis $source"
git push --quiet origin "HEAD:refs/heads/$branche"
echo "Publié dans la branche $branche."
