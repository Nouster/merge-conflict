#!/usr/bin/env bash
# Teste la migration Supabase sur un Postgres vide : bouchon auth, migration (deux fois : rejouable), tests.
# Usage : DATABASE_URL=postgres://… supabase/tests/run.sh
set -euo pipefail
cd "$(dirname "$0")/.."
psql() { command psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -q -o /dev/null "$@"; }
psql -f tests/stub-auth.sql
for f in migrations/*.sql; do psql -f "$f"; psql -f "$f"; done
# #452 Toute la suite rejouée sur la base à jour : c'est ce que fait la première application automatique
# sur un projet dont les fichiers ont été exécutés à la main.
for f in migrations/*.sql; do psql -f "$f"; done
# Les tests ci-dessous comptent leurs propres grilles
psql -c 'delete from public.grids'
psql -f tests/rls.test.sql
psql -f tests/runs.test.sql
psql -f tests/duels.test.sql
psql -f tests/saves.test.sql
psql -f tests/transfer.test.sql
psql -f tests/funnel.test.sql
psql -f tests/metrics.test.sql
psql -f tests/comments.test.sql
# grids.sql (généré depuis src/grids, #351) : valide et rejouable ; vidé ensuite pour ne pas gêner les tests ci-dessus
psql -f grids.sql
psql -f grids.sql
