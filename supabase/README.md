# Supabase · multijoueur asynchrone

- `migrations/` : schéma, règles d'accès (RLS) et fonctions SQL. À exécuter dans l'éditeur SQL de chaque projet Supabase (prod, develop), dans l'ordre des noms de fichiers. Chaque fichier est rejouable sans risque.
- `tests/` : tests de la migration sur un Postgres vide (`DATABASE_URL=… supabase/tests/run.sh`), lancés par la CI (workflow `Supabase`).

## Deux projets (#401)
| | Projet Supabase | Site |
|---|---|---|
| Production | `Merge-Conflict` | merge-conflict.dev (`main`) |
| Develop | `merge-conflict-develop` | site de test (`develop`) |

- Nouvelle migration : d'abord sur **develop** (à la fusion de la PR), puis sur la **production** au moment de la release.
- Secrets : seules les clés publishable sont dans le dépôt. La clé `service_role` et les mots de passe des bases ne sortent pas de Supabase ; ce dont la CI a besoin va directement dans les secrets GitHub Actions.

## Mettre en place un projet
1. Supabase → **Authentication → Sign In / Providers** : activer **Allow anonymous sign-ins**.
2. Supabase → **SQL Editor → New query** : coller chaque fichier de `migrations/`, dans l'ordre, puis `grids.sql`, **Run**. Résultat attendu : « Success. No rows returned ».
3. Vérifier : nouvelle requête `select public.ping();` → `pong`.
4. L'URL du projet et sa clé publishable vont dans `src/onlineprojects.ts` (lu aussi par `.github/workflows/supabase-weekly.yml`).

## Grilles et classement (#347, #351)
- `grids.sql` : généré par `npm run grids:sql` depuis `src/grids` (id, branche, version, `max_score`, `min_duration_ms`) ; la CI échoue s'il est périmé. `submit_run` s'en sert pour refuser un score impossible. À rejouer à chaque nouvelle grille : la CI le fait toute seule après un push sur `develop` ou `main` si le secret du projet existe, `SUPABASE_DB_URL` pour la production, `SUPABASE_DB_URL_DEVELOP` pour develop (Settings → Secrets and variables → Actions ; même chaîne **Session pooler** que l'export), sinon on le colle dans l'éditeur SQL.
- Fonctions du classement : `submit_run` (bornes, 30 envois / heure, rejouable grâce à `client_id`), `grid_leaderboard` (premiers essais seulement, métriques `score` / `time` / `mystery`), `my_runs` (historique du joueur). Aucune table n'est lisible directement.
- Version d'une grille : `GRID_VERSION` (`src/scorecore.ts`). La monter si le contenu d'une grille change ses points : les clients qui ont l'ancienne version sont alors refusés.

## Export hebdomadaire (facultatif)
Secrets du dépôt (Settings → Secrets and variables → Actions) :
- `SUPABASE_DB_URL` (production) : Supabase → **Connect → Session pooler** (chaîne `postgresql://…`, mot de passe de la base inclus).
- `SUPABASE_EXPORT_PASSPHRASE` : une phrase secrète ; l'export est chiffré (`gpg -d export.sql.gpg`) car le dépôt est public.

## Modération
Masquer un run : Table Editor → `runs` → colonne `hidden` à `true`.
