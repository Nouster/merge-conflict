# Supabase · multijoueur asynchrone

- `migrations/` : schéma, règles d'accès (RLS) et fonctions SQL. Appliqués dans l'ordre des noms de fichiers. Chaque fichier est rejouable sans risque.
- `tests/` : tests de la migration sur un Postgres vide (`DATABASE_URL=… supabase/tests/run.sh`), lancés par la CI (workflow `Supabase`).
- `analytics.sql` : requêtes en lecture seule pour l'éditeur SQL (difficulté par grille, retour des joueurs). Ce n'est pas une migration.

## Deux projets (#401)
| | Projet Supabase | Site |
|---|---|---|
| Production | `Merge-Conflict` | merge-conflict.dev (`main`) |
| Develop | `merge-conflict-develop` | site de test (`develop`) |

- Nouvelle migration : sur **develop**, appliquée seule à la fusion de la PR (#452) ; sur la **production**, encore à la main au moment de la release.
- Secrets : seules les clés publishable sont dans le dépôt. La clé `service_role` et les mots de passe des bases ne sortent pas de Supabase ; ce dont la CI a besoin va directement dans les secrets GitHub Actions.

## Application automatique (#452)
Réglage unique, projet `merge-conflict-develop` : **Project Settings → Integrations → GitHub**, installer l'application Supabase sur **ce seul dépôt**, répertoire de travail `.`, branche de production `develop`, activer **Deploy to production**.

- Les migrations en attente s'appliquent à la fusion suivante. Une erreur n'apparaît qu'**après** la fusion, en échec sur GitHub, et bloque les migrations suivantes.
- Une migration appliquée ne se modifie plus et ne se supprime plus : on en ajoute une nouvelle.
- La CI refuse `drop table`, `drop column`, `truncate` et `delete from` hors fonction, sauf avec le commentaire `-- destructive: ok` sur la ligne.

## Mettre en place un projet à la main
1. Supabase → **Authentication → Sign In / Providers** : activer **Allow anonymous sign-ins**.
2. Supabase → **SQL Editor → New query** : coller chaque fichier de `migrations/`, dans l'ordre, puis `grids.sql`, **Run**. Résultat attendu : « Success. No rows returned ».
3. Vérifier : nouvelle requête `select public.ping();` → `pong`.
4. L'URL du projet et sa clé publishable vont dans `src/onlineprojects.ts` (lu aussi par `.github/workflows/supabase-weekly.yml`).

## Sauvegarde de la progression (#405)
Connexion facultative avec Google ou GitHub. À régler dans chaque projet (develop d'abord), directement dans Supabase, jamais dans le dépôt :
1. **Authentication → Sign In / Providers** : activer **GitHub** (et **Google**, en production seulement : le jeu masque son bouton sur develop) avec son identifiant et son secret OAuth, et activer **Manual linking** (il rattache le compte anonyme du joueur, qui garde son pseudo et ses duels).
2. Chez Google et GitHub, l'adresse de retour est celle de Supabase : `https://<projet>.supabase.co/auth/v1/callback`.
3. **Authentication → URL Configuration → Redirect URLs** : l'adresse exacte de la page du jeu, `/` final compris (le jeu envoie `origin + pathname`).
4. **SQL Editor** : `migrations/20261223000000_player_saves.sql`, puis `migrations/20261224000000_account_transfer.sql` (#406).

- Table `player_saves`, une ligne par compte rattaché : `rev` monte à chaque envoi, `previous` garde la copie d'avant la dernière fusion ou remise à zéro (dépannage). Fermée : tout passe par `get_save` et `push_save`, qui n'agissent que sur le joueur connecté et refusent un compte anonyme.
- La fusion se fait dans le jeu (`src/synccore.ts`). Une sauvegarde n'est jamais crue pour un duel ou un classement.
- Rejoindre un compte existant (#406) : `create_ticket` avec la session anonyme, puis `claim_ticket` avec celle du compte. Runs et duels sont transférés, essais renumérotés par date, compte anonyme effacé. Un ticket sert une fois, 15 minutes, et seul son sha256 est gardé (`account_tickets`).
- `duel_opponents` renvoie `verified` (✓ Verified) : un booléen, jamais le fournisseur.
- Nom et e-mail restent dans Supabase Auth, aucune fonction ne les renvoie.

## Grilles et classement (#347, #351)
- `grids.sql` : généré par `npm run grids:sql` depuis `src/grids` (id, branche, version, `max_score`, `min_duration_ms`) ; la CI échoue s'il est périmé. `submit_run` s'en sert pour refuser un score impossible. La même commande écrit les lignes nouvelles ou modifiées dans une migration `_grids` : c'est elle qui atteint les bases.
- Fonctions du classement : `submit_run` (bornes, 30 envois / heure, rejouable grâce à `client_id`), `grid_leaderboard` (premiers essais seulement, métriques `score` / `time` / `mystery`), `my_runs` (historique du joueur). Aucune table n'est lisible directement.
- Langues (#526) : `grids.lang` se déduit de l'identifiant (`en-git-1` → `en`). `lang_leaderboard` classe une branche, ou toutes, dans une langue ; `scope_leaderboard` reste le classement français.
- Version d'une grille : `GRID_VERSION` (`src/scorecore.ts`). La monter si le contenu d'une grille change ses points : les clients qui ont l'ancienne version sont alors refusés.

## Export hebdomadaire (facultatif)
Secrets du dépôt (Settings → Secrets and variables → Actions) :
- `SUPABASE_DB_URL` (production) : Supabase → **Connect → Session pooler** (chaîne `postgresql://…`, mot de passe de la base inclus).
- `SUPABASE_EXPORT_PASSPHRASE` : une phrase secrète ; l'export est chiffré (`gpg -d export.sql.gpg`) car le dépôt est public.

## Modération
Masquer un run : Table Editor → `runs` → colonne `hidden` à `true`.
