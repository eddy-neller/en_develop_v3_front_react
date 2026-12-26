#!/usr/bin/env bash
# Tout ce qui se mesure sur un module du front, en une fois : visite de ses pages
# avec captures, tests unitaires, fichiers de textes. N'écrit rien dans le back.
#   check-module.sh <module> --out <dossier>
#   check-module.sh liste
# Code de sortie : 0 si les tests et la visite passent, 1 sinon, 2 si l'usage est
# incorrect, si le port sert un autre dossier ou si le serveur ne démarre pas.
set -uo pipefail

# module | dossier du front | dossier des textes | namespaces (tous si vide) | routes | back | v2
MODULES='
guestbook|src/features/Guestbook|src/features/Guestbook/locales||/guestbook|service_community Guestbook|features/Guestbook
portfolio|src/features/Portfolio|src/features/Portfolio/locales||/portfolio|service_community Portfolio|features/Portfolio
partner|src/features/Partner|src/features/Partner/locales||/partner|service_community Partner|features/Partner
survey|src/features/Survey|src/features/Survey/locales||/survey|service_community Survey|features/Survey
gallery|src/features/Gallery|src/features/Gallery/locales||/gallery|service_community Gallery|features/Gallery
jukebox|src/features/Jukebox|src/features/Jukebox/locales||/jukebox|service_community Jukebox|features/Jukebox
news|src/features/News|src/features/News/locales||/news|service_community News|features/News
contact|src/features/Contact|src/features/Contact/locales||/user/contact|service_community Contact|features/Contact
mailbox|src/features/Mailbox|src/features/Mailbox/locales||/user/mailbox|service_community Mailbox|features/Mailbox
forum|src/features/Forum|src/features/Forum/locales||/forum|service_community Forum|features/Forum
contactform|src/features/ContactForm|src/features/ContactForm/locales||/contact |service_community ContactForm|pages/ContactPage.tsx
auth|src/features/Auth|src/features/Auth/locales||/(login\|register\|forgot-password)|service_identity|features/Auth
user|src/features/User|src/features/User/locales||/(user( \|/(profile\|password\|avatar\|userbar) )\|public-profile)|service_identity, service_community Member|features/User
shop|src/features/Shop|src/features/Shop/locales||/(products\|cart\|user/addresses)|service_shop|aucun
accueil|src/components src/pages|src/locales|home about notFound|/( \|about \|\*)|aucun en propre|pages
'
rows() { grep '|' <<<"$MODULES"; }
usage() {
  echo "usage : check-module.sh <module> --out <dossier>" >&2
  echo "modules : $(rows | cut -d'|' -f1 | tr '\n' ' ')" >&2
  exit 2
}

name="${1:-}"
name="${name,,}"
if [ "$name" = liste ]; then
  rows | cut -d'|' -f1
  exit 0
fi
[ $# -eq 3 ] && [ "$2" = --out ] || usage
row=$(rows | grep "^$name|") || usage
# « | » d'une expression de routes est écrit « \| » dans le tableau.
IFS=$'\t' read -r _ dir locales namespaces routes back v2 < <(
  sed 's/\\|/\x01/g; s/||/|-|/g; s/|/\t/g; s/\x01/|/g' <<<"$row"
)
[ "$namespaces" = - ] && namespaces=""

root=$(git rev-parse --show-toplevel) && cd "$root" || exit 2
mkdir -p "$3/captures" && out=$(cd "$3" && pwd)
# Celui du serveur déjà lancé dans ce dossier : Vite en refuse un deuxième.
running=$(node --input-type=module -e "
  import { runningServerPort } from './e2e/support/devServer.ts';
  console.log(runningServerPort() ?? 4300);")
export E2E_PORT="${E2E_PORT:-$running}"
port="$E2E_PORT"
skill="$root/.claude/skills/check-module"

# Un serveur déjà lancé peut servir un autre dossier (worktree) : la visite
# jugerait alors un autre code.
server=""
pid=$(ss -ltnpH "sport = :$port" 2>/dev/null | grep -oP 'pid=\K\d+' | head -1)
if [ -n "$pid" ]; then
  served=$(readlink "/proc/$pid/cwd")
  if [ "$served" != "$root" ]; then
    echo "Le port $port sert $served, pas $root : l'arrêter, ou choisir E2E_PORT." >&2
    exit 2
  fi
else
  node node_modules/vite/bin/vite.js --port "$port" --strictPort >"$out/serveur.log" 2>&1 &
  server=$!
  trap 'kill "$server" 2>/dev/null' EXIT
  for _ in $(seq 60); do
    ss -ltnH "sport = :$port" | grep -q . && break
    if ! kill -0 "$server" 2>/dev/null; then
      echo "Le serveur ne démarre pas : $out/serveur.log" >&2
      exit 2
    fi
    sleep 0.5
  done
fi

TOUR_SHOTS="$out/captures" npx playwright test \
  --config playwright.pages.config.ts tour \
  --grep "(guest|member|moderator) $routes" >"$out/visite.log" 2>&1 &
tour=$!
# shellcheck disable=SC2086 # un ou plusieurs dossiers
npx vitest run $dir >"$out/tests.log" 2>&1 &
tests=$!
# shellcheck disable=SC2086 # une liste de namespaces
node "$skill/scripts/texts.mjs" "$root" "$locales" $namespaces >"$out/textes.log" 2>&1
wait "$tests"; tests_code=$?
wait "$tour"; tour_code=$?

{
  echo "# $name, $(git log -1 --format='%h' ) sur $(git branch --show-current)"
  echo
  echo "- front : \`$dir\` ; back : $back ; v2 : $v2"
  echo "- pages : \`$routes\`"
  echo
  echo "## Visite (code $tour_code)"
  sed 's/^/    /' "$out/visite.log"
  echo
  echo "## Tests unitaires (code $tests_code)"
  grep -E 'FAIL|Test Files|Tests ' "$out/tests.log" | sed 's/^/    /'
  echo
  echo "## Textes"
  cat "$out/textes.log"
  echo
  echo "## Captures à regarder"
  echo "Dans \`$out/captures\` :"
  find "$out/captures" -name '*.png' -printf '- %f\n' | sort
} >"$out/bilan.md"
cat "$out/bilan.md"
[ "$tests_code" = 0 ] && [ "$tour_code" = 0 ]
