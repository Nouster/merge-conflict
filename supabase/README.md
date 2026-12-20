# Supabase · multijoueur asynchrone

- `migrations/` : schéma, règles d'accès (RLS) et fonctions SQL. À exécuter dans l'éditeur SQL de chaque projet Supabase (prod, develop), dans l'ordre des noms de fichiers. Chaque fichier est rejouable sans risque.
- `tests/` : tests de la migration sur un Postgres vide (`DATABASE_URL=… supabase/tests/run.sh`), lancés par la CI (workflow `Supabase`).

## Mettre en place un projet
1. Supabase → **Authentication → Sign In / Providers** : activer **Allow anonymous sign-ins**.
2. Supabase → **SQL Editor → New query** : coller tout le fichier de `migrations/`, **Run**. Résultat attendu : « Success. No rows returned ».
3. Vérifier : nouvelle requête `select public.ping();` → `pong`.
4. L'URL du projet et sa clé publishable vont dans `src/online.ts` (`PROJECTS`) et `.github/workflows/supabase-weekly.yml`.

## Export hebdomadaire (facultatif)
Secrets du dépôt (Settings → Secrets and variables → Actions) :
- `SUPABASE_DB_URL` : Supabase → **Connect → Session pooler** (chaîne `postgresql://…`, mot de passe de la base inclus).
- `SUPABASE_EXPORT_PASSPHRASE` : une phrase secrète ; l'export est chiffré (`gpg -d export.sql.gpg`) car le dépôt est public.

## Modération
Masquer un run : Table Editor → `runs` → colonne `hidden` à `true`.
