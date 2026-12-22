#!/usr/bin/env bash
# Teste la migration Supabase sur un Postgres vide : bouchon auth, migration (deux fois : rejouable), tests.
# Usage : DATABASE_URL=postgres://… supabase/tests/run.sh
set -euo pipefail
cd "$(dirname "$0")/.."
psql() { command psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -q -o /dev/null "$@"; }
psql -f tests/stub-auth.sql
for f in migrations/*.sql; do psql -f "$f"; psql -f "$f"; done
psql -f tests/rls.test.sql
psql -f tests/runs.test.sql
psql -f tests/duels.test.sql
psql -f tests/saves.test.sql
psql -f tests/transfer.test.sql
# grids.sql (généré depuis src/grids, #351) : valide et rejouable ; vidé ensuite pour ne pas gêner les tests ci-dessus
psql -f grids.sql
psql -f grids.sql
