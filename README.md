# Merge Conflict

```
<<<<<<< HEAD
Des mots croisés pour développeurs.
=======
Résous les conflits, trouve le merge final.
>>>>>>> feature/toi
```

**Jouer :** https://merge-conflict.dev/
**Site de test (branche `develop`) :** https://develop.merge-conflict-develop.pages.dev/ (privé, protégé par Cloudflare Access : connexion par code envoyé par e-mail).

## Le jeu

Chaque thème (une « branche ») propose 3 niveaux de difficulté croissante, de 5 grilles chacun. Les cases dorées numérotées forment le **merge final**, un mot mystère à deviner. Le trouver tôt rapporte un gros bonus.

| Niveau | Définitions | Vérification | Debugs ◆ |
|---|---|---|---|
| 1 | directes | quand le joueur valide le mot ; les lettres fausses s'affichent | 3 |
| 2 | détournées | quand le joueur valide le mot ; les lettres fausses s'affichent | 2 |
| 3 | en code | quand le joueur valide le mot ; juste ou faux, sans détail | 1 |

Le joueur tape librement : rien n'est vérifié à la frappe. Une erreur n'est comptée qu'à la validation (bouton « Valider » ou touche Entrée), et revalider la même proposition fausse ne compte pas deux fois.

**Points**
- Mot trouvé : 25, 50 ou 75 selon le niveau, + 5 par lettre, multiplié par le combo (jusqu'à ×3 en enchaînant les mots sans erreur).
- Cascade : un mot qui croise des mots déjà trouvés gagne un bonus, multiplié par le combo : 10, 30, 60, 100, 150 ou 210 points pour 1 à 6 mots reliés. Rien en examen ni pour un mot révélé.
- Merge final : jamais révélé, le joueur le reconstitue avec les cases dorées. 2 500 + jusqu'à 1 500 de bonus selon la part de la grille encore vide : toujours plus que n'importe quel mot. Mauvaise proposition : −200. La grille n'est terminée qu'une fois le merge final trouvé.
- Debugs ◆, derrière le bouton « Debug ◆ » : révéler une lettre (1), linter un mot aux niveaux 2 et 3 (1 ; montre les lettres justes et fausses déjà tapées, sans compter d'erreur), révéler un mot (2, ne rapporte rien). Une aide se paie seulement en ◆ et ne casse pas le combo. Chaque ◆ gardé vaut 100 points. On part avec 3, 2 ou 1 ◆ selon le niveau ; 5 mots d'affilée en rapportent un par grille (puis +100 points aux 12e, 16e, 20e… mots ; aux 8e, 12e… si le ◆ est déjà gagné) ; 5 ◆ au maximum, les ◆ des Notions en trop restent en réserve pour la grille suivante.
- Erreurs (mot validé faux) : niveau 1, combo remis à zéro ; niveaux 2 et 3, −50 en plus.
- Checks (comme une CI) : ✓ grille finie · ✓ 2 erreurs au plus (3 sur une grille de plus de 20 mots) · ✓ merge final trouvé avant la fin de la grille.

La progression (records, checks) reste dans le navigateur du joueur.

**Animations** (dans l'univers du dev, sans son) :
- accueil : le git graph se dessine à la première ouverture de la visite (main, puis chaque branche) ; au retour d'une partie, le niveau qui vient de changer s'anime (checks un à un, record) et une branche terminée se merge dans main ;
- mot validé : chaque lettre est une étape d'une pipeline de CI qui passe au vert, badge `build | passing` ; chaque case reçoit l'icône merge de GitHub, qui reste dans son coin ;
- cascade : une pastille annonce le bonus à côté du mot (`merge 3 commits +50`), puis les cases partagées explosent une à une ; « octopus merge » dès 3 mots reliés, « cthulhu merge » dès 5 ;
- lettres fausses (niveaux 1 et 2) : la pipeline s'arrête en rouge sur la première lettre fausse, badge `build | failing` ;
- mot faux (niveau 3) : marqueurs `<<<<<<<` / `>>>>>>>` autour du mot ;
- linter : un faisceau balaie le mot, les lettres tapées se retournent une à une (un tic par lettre), le prix s'envole vers son compteur, et un tampon « lint clean ✓ » tombe si tout est juste ;
- merge final : un terminal affiche la sortie du `git push` sur la branche de la grille, puis la pull request passe de *Open* à *Merged* (« Merge pull request » se presse tout seul) et le mot arrive comme un diff ; une mauvaise proposition est refusée dans le même terminal (`! [rejected]`, en rouge) et la carte tremble ;
- fin de partie (grille complète et merge final trouvé) : un bandeau `✓ Deployed to production` avec le bonus du merge final ; trouvé tôt, le déploiement attend la fin de la grille ;
- écran de fin : un run de CI (`Build #N · titre`), les 3 conditions sont 3 jobs (`grille-finie`, `max-2-erreurs`, `merge-anticipe`) qui passent ou échouent l'un après l'autre, puis le score défile.

Avec le réglage système « réduire les animations », seules les couleurs changent.

**Son** (coupé par défaut, généré dans le navigateur, sans fichier audio) : une question « Activer le son ? » s'affiche une fois au-dessus de la grille, puis deux boutons dans la barre du haut :
- **ambiance** : musique lo-fi dont le tempo (72 → 128 BPM) et les instruments suivent le combo ; elle « décroche » quand le combo casse ;
- **effets** : clic doux à la frappe, disque dur pendant la pipeline, `git push` pour un mot validé, bips de panne de PC pour une lettre fausse, cloche du terminal pour un conflit, barre de progression quand le combo monte, plantage quand il casse, point d'arrêt pour un jeton de debug, modem 56k pour le merge final, bip de démarrage réussi en fin de grille.

Sur iPhone, le mode silencieux est respecté.

**Introduction** : en arrivant sur l'accueil, un conflit git se résout en grille de mots croisés (MERGE et CONFLICT reliés par GIT), puis une pull request est validée (≈ 5,5 s). Elle se joue une fois par visite, se passe d'un toucher ou d'une touche, et n'apparaît ni sur un lien direct vers une grille ni avec « réduire les animations ». Pour la revoir : ajouter `?intro` à l'adresse.

## Ajouter une grille

1. Écris `content/<thème>/niveau-<N>.json` en copiant un fichier existant : titre, merge final, mots avec définition, variante et « Le savais-tu ? ». Réponses en majuscules sans accent. Les mots sont choisis et placés avec `npm run grids:plan` ([`docs/grilles-croisees.md`](docs/grilles-croisees.md)).
2. Lance `npm run grids` : le script choisit les cases du merge final et écrit `src/grids/<thème>-<N>.json`.
3. Si c'est une nouvelle branche, suis [`docs/nouvelle-branche.md`](docs/nouvelle-branche.md).
4. Commite le contenu **et** la grille générée.

Plusieurs grilles par niveau : la grille 1 reste `niveau-<N>.json` ; les suivantes sont `content/<thème>/niveau-<N>/grille-<K>.json` (K ≥ 2) et génèrent `src/grids/<thème>-<N>-<K>.json`. Un mot peut revenir dans plusieurs grilles d'une branche, 3 fois au plus.

Dans une définition, le texte entre `accents graves` s'affiche comme du code.

## Fiches notions

Chaque mot (et chaque merge final) a une fiche détaillée, centrée sur Java : `content/fiches/<thème>/<mot>.md` (nom du fichier = mot en minuscules).

```markdown
---
mot: HERITAGE          # réponse de la grille
titre: Héritage
niveau: 1              # niveau de la grille où le mot apparaît
voir_aussi: [REDEFINITION, SUPER]   # autres mots du thème
docs:
  - titre: The Java Tutorials – Inheritance
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
---

## Définition
## Analogie
## En Java        (un bloc ```java obligatoire)
## Pièges courants
## À retenir
```

`npm run validate` vérifie chaque fiche (en-tête, sections dans l'ordre, exemple Java, liens `voir_aussi`, liens `https://`). Avec `FICHES_STRICT=1` (activé en CI), un mot de grille sans fiche est une erreur. La 3e section s'appelle « En Java », ou « En pratique » pour un exemple dans un autre langage (`sql`, `bash`, `yaml`, `dockerfile`, `http`, `json`, `html`, `javascript`, `ini`, `hcl`). `npm run check:examples` vérifie chaque exemple : Java compilé (JDK 17+, `javac --release 17`, avec JUnit 5, Mockito et AssertJ téléchargés par `npm run java-libs`), SQL exécuté sur SQLite en mémoire, shell relu par `bash -n`, YAML analysé, Dockerfile relu, messages HTTP relus (ligne de requête ou de statut, en-têtes, corps JSON analysé), JSON analysé, inventaire INI et Terraform HCL relus (sections, blocs, accolades), JavaScript relu par `node --check`, HTML relu (balises fermées, scripts en ligne) ; la CI le fait aussi. `npm run test:unit` teste le validateur lui-même.

Les exemples ne déclarent pas de classe `public` (chaque bloc est compilé seul, dans un fichier `Exemple.java`).

## Développement

```bash
npm install
npm run dev        # serveur local
npm run grids      # régénère les grilles depuis content/
npm run grids:plan -- <branche>   # propose des grilles très croisées, sans rien changer (docs/grilles-croisees.md)
npm run validate   # vérifie les grilles et les fiches
npm run test:unit  # tests du validateur de fiches
npm run build      # validation + typage + build dans dist/
npm run test:e2e   # tests de bout en bout sur le build (Playwright)
```

Première fois : `npx playwright install chromium`.

Stack : Vite + TypeScript, sans framework. Site 100 % statique.

## Parcours d'une modification

```
branche de travail ──PR──▶ develop ──PR──▶ main
                           │               │
                           ▼               ▼
                Cloudflare Pages        merge-conflict.dev/
                  (test, privé)           (production)
```

1. Crée une branche depuis `develop` (`fix/…`, `feat/…`) et ouvre une PR **vers `develop`**. La CI vérifie et teste la PR, sans rien publier.
2. Une fois la PR mergée dans `develop`, le site de test est mis à jour en quelques minutes : bandeau jaune « develop », progression séparée de la production.
3. Quand tout est validé sur le site de test, ouvre une PR de `develop` vers `main`. Son merge met à jour la production.

La production (`main`) est publiée sur GitHub Pages. Le site de test (`develop`) est publié sur Cloudflare Pages (projet `merge-conflict-develop`), protégé par Cloudflare Access. La CI a besoin des secrets `CLOUDFLARE_API_TOKEN` et `CLOUDFLARE_ACCOUNT_ID`, et échoue si le site de test est accessible sans connexion.

**Domaine :** `merge-conflict.dev` est acheté et géré chez Cloudflare. Les enregistrements CNAME `@` et `www` pointent vers `nouster.github.io` en « DNS only » (sans proxy, pour que GitHub renouvelle le certificat HTTPS), et le TXT `_github-pages-challenge-Nouster` prouve à GitHub que le domaine nous appartient : ne pas le supprimer. L'ancienne adresse `nouster.github.io/merge-conflict` redirige vers la nouvelle.

## CI/CD

`.github/workflows/deploy.yml`, à chaque push sur `main` :
1. vérifie que les grilles commitées correspondent au contenu ;
2. valide chaque grille (croisements, mots accidentels, grille d'un seul tenant, mot mystère) ;
3. vérifie le typage et construit le site ;
4. lance les tests de bout en bout (`e2e/`) : chaque grille est jouée jusqu'à « Branch merged », puis les règles du jeu sont vérifiées (merge final, anecdotes, validation, clavier mobile) ;
5. seulement si tout est vert, publie la production (GitHub Pages) et, sur `develop`, le site de test (Cloudflare Pages).

Les pull requests passent par les quatre premières étapes, sans déploiement. En cas d'échec, le rapport Playwright (captures, traces) est téléchargeable depuis le run, dans les artefacts.

## Patch notes

Release notes live in [`CHANGELOG.md`](CHANGELOG.md), **in English**, written for players (not a list of commits), with no dates:

- every PR that changes something for players adds a `- feat: …` or `- fix: …` line under `## Upcoming · …`;
- in the release PR (`release/vX.Y.Z` → `main`), the Upcoming section becomes the new version (`## v1.3.0 · Title`) and an empty Upcoming section is recreated;
- `npm run validate` checks the format; the game shows these releases on its Patch notes page, generated at build time.

Project conventions (language, workflow) are in [`CLAUDE.md`](CLAUDE.md).

## Licence

Merge Conflict est un logiciel propriétaire : tous droits réservés (voir [`LICENSE`](LICENSE)). Le code, les grilles, les anecdotes et les fiches notions ne peuvent pas être copiés, modifiés ni republiés (site, store d'applications ou autre) sans accord écrit. Les composants tiers gardent leur propre licence : voir [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
