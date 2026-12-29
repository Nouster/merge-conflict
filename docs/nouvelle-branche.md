# Nouvelle branche : mode d'emploi

Document de référence unique pour ajouter une branche au jeu : **3 niveaux, 5 grilles croisées par niveau, une fiche par notion**. Suivre les étapes dans l'ordre. Deux documents complètent celui-ci et ne sont pas recopiés, **à lire en entier avant de commencer** :

- [`content/GUIDE.md`](../content/GUIDE.md) : écrire les définitions, les « Le savais-tu ? » et les fiches ;
- [`grilles-croisees.md`](grilles-croisees.md) : composer et placer les grilles.

`<id>` désigne l'identifiant de la branche, par exemple `spring`. Exemples à lire : `content/spring/niveau-1.json` (grille), `content/spring/niveau-3/grille-2.json` (niveau 3), `content/fiches/spring/bean.md` (fiche courte).

| Contenu attendu | Par niveau | Total |
|---|---|---|
| Grilles | 5 | 15 |
| Mots par grille | 30 à 34, 32 visés | environ 480 |
| Notions déjà vues dans la branche | 2 au plus par grille | |
| Réserve de notions à réunir avant de composer | environ 225 | environ 675 |
| Fiches, merges finaux compris | environ 160 | 450 à 495 |

## 1. Cadrer avec Momo

Momo joue aux grilles : **ne jamais lui montrer un mot, un indice ni un merge final**, ni dans un message, ni dans un document, ni dans une capture. Une PR de contenu commence par « Spoiler warning ». Il valide le cadre, pas les listes de mots.

- [ ] **Sujet** : public, ce que la branche couvre, ce qu'elle laisse aux autres branches (frontière écrite), langages des exemples, grands thèmes de chaque niveau.
- [ ] **Périmètre** : ajouter la branche à `content/PERIMETRES.md` (dedans, dehors) et le faire valider.
- [ ] **Identité**, sur une maquette faite à partir du vrai jeu (ordinateur et téléphone) :
  - `id` : **lettres minuscules seulement**, sans accent, chiffre ni tiret (l'adresse `#/<id>/1` ne reconnaît rien d'autre). `home`, `init` et `hotfix` sont pris. Il ne change plus une fois la branche ouverte : sauvegardes, classements et futures traductions s'en servent ;
  - nom complet et nom court (8 caractères au plus, comme les plus longs aujourd'hui) ;
  - **couleur** : `color`, un code `#rrggbb`, différent des autres branches, contraste d'au moins 4,5:1 sur le fond `#0d1117` ; une **seconde couleur** `color2` est possible (mêmes règles, la paire différente des autres branches) : la branche se dégrade alors de `color` (départ) à `color2` (arrivée) sur l'accueil, la grille, la fin de grille, les Notions et les Stats (#720), et le texte garde `color` ;
  - **logo** 24×24 d'une seule couleur, **forme du circuit** (`curves`, `tables` ou `chips`), **musique**.

Un développement se fait dans un ticket à part, **avant** la PR 1 :
- un **langage d'exemple absent de la liste** de l'étape 5 (Kotlin, par exemple).

## 2. Tickets et pull requests

Tickets et PR en anglais, assignés à `Nouster`, labels `content` et `feature`, milestone de la branche (à créer). Une PR par ligne, chacune fusionnée avant de commencer la suivante :

| PR | Contenu | Patch note |
|---|---|---|
| 1 | Niveau 1 et toute l'étape 6 (code), avec `"available": false, "preview": true` | label `no-changelog` |
| 2 | Niveau 2 | label `no-changelog` |
| 3 | Niveau 3 | label `no-changelog` |
| 4 | Ouverture aux joueurs (étape 9), **après l'accord de Momo** | une ligne `- feat:` |

`preview` rend la branche jouable sur le site de test seulement. Les patch notes ne parlent jamais du site de test, d'où le label sur les trois premières PR.

`develop` exige une branche à jour. Après y avoir fusionné `develop`, relancer l'étape 7 : mots partagés, seuils des grades et table des grilles bougent avec les autres PR de contenu.

## 3. Réunir les notions

Balayer la documentation officielle du sujet (commandes, glossaires, API, outils), pas seulement ce que le jeu contient déjà. S'il manque des mots, élargir le balayage aux sujets voisins : ne pas demander à Momo.

- [ ] **Environ 225 notions par niveau.** Une réserve de 160 mots pour 160 places échoue toujours ; IaC a dû passer de 495 à 675 notions pour ne presque rien répéter.
- [ ] **Niveau** : 1 = junior (1 an d'expérience), 2 = 3 ans, 3 = 5 ans.
- [ ] **Longueurs variées** : beaucoup de mots de 3 et 4 lettres (ils créent les croisements), des mots moyens, quelques-uns de 8 à 10 lettres. 13 lettres au plus.
- [ ] **Réponses en anglais** par défaut, `A` à `Z` seulement. Synonymes et abréviations courants admis, une seule forme par grille, sans mention « abréviation » dans l'indice.
- [ ] **Mots déjà pris** par une autre branche : `grep -rl '"answer": "MOT"' content/`. À garder seulement si l'angle diffère vraiment.

La réserve est un fichier hors dépôt : `{ "notions": [{ "mot", "niveau", "grappe", "confusables" }] }`. `grappe` rapproche les mots d'une même famille, `confusables` évite de croiser deux mots qui se confondent.

## 4. Composer et écrire les grilles

Grille 1 : `content/<id>/niveau-N.json`. Grilles 2 à 5 : `content/<id>/niveau-N/grille-K.json`. Elles deviennent `<id>-N` et `<id>-N-K`.

**1. Le squelette.** `grids:plan` lit les fichiers de grille : créer d'abord les 5 du niveau, avec `"words": []` et sans `layout`.

```json
{
  "theme": "<id>",
  "level": 1,
  "title": "Démarrer un projet",
  "branch": "feat/demarrer",
  "seed": 1,
  "mystery": { "answer": "…", "clue": "…", "fact": "…" },
  "words": []
}
```

- [ ] `title` : unique dans la branche, 34 caractères au plus (le plus long aujourd'hui).
- [ ] `branch` : nom de branche Git de la grille, `<type>/<sujet>` (règles dans `content/GUIDE.md`, partie 1). Jamais une réponse ni le merge final.
- [ ] `mystery` : une notion centrale de la grille, absente de ses mots.

**2. La composition**, un niveau à la fois (compter plusieurs minutes). Finir les points 2 et 3 d'un niveau avant de composer le suivant : la commande évite les mots des `layout` déjà recopiés, et sa proposition écrase la précédente.

```bash
npm run grids:plan -- <id> --level 1 --notions <réserve> --uses 1
```

`--uses 1` évite toute répétition dans la branche. La proposition va dans `.cache/plan-<id>.json`. Une grille marquée `✗` est sous la cible : essayer d'autres `--seed`, puis élargir la réserve, surtout en mots courts.

**3. Le contenu.** Recopier `layout` dans chaque fichier et écrire ses mots :

```json
{ "answer": "STARTER", "clue": "…", "alt": ["…"], "fact": "…" }
```

- [ ] `alt` : une variante Hotfix par mot, sous un autre angle et jamais plus difficile. Les examens s'en servent aussi.
- [ ] Un mot revu a une définition **et** une variante différentes des précédentes. Les grilles se jouent dans n'importe quel ordre : chaque définition se comprend seule.
- [ ] **Indices à trou** : la réponse, mise à la place de `___`, donne une phrase ou un code correct. Jamais de `___` dans un `fact`.
- [ ] **Niveau 3 en code seul** : définition et variante sont un extrait de code, de configuration, de log ou de terminal, 1 à 4 lignes de 38 caractères, avec `___`, sans phrase. Ajouter `<id>: [3]` à `CODE_ONLY` dans `scripts/lib/content.mjs` pour que la validation le vérifie.
- [ ] **Paires souvent confondues** (facultatif) : champ `"confusion": { "with": "AUTRE", "hint": "…" }` sur les **deux** mots, et la paire dans `content/confusions.json` avec `"theme": "<id>"`. Copier une paire existante.

Pour changer un mot ensuite : modifier `words`, puis `npm run grids:place -- <grille>` ([`grilles-croisees.md`](grilles-croisees.md), partie 3).

**Ce qui se règle seul**, sans rien écrire dans le contenu : le mot verrouillé des grilles 3, 4 et 5 du niveau 1 ([`mot-verrouille.md`](mot-verrouille.md)), les deux mots gardés pour les cases spéciales dans les grilles 3 à 5 de chaque niveau, les mots à trous du départ (10, 8 ou 5 selon le niveau), les cases dorées (choisies par `seed`), les cherry-picks.

## 5. Écrire les fiches et les extraits d'examen

Une fiche par mot et par merge final : `content/fiches/<id>/<mot en minuscules>.md`.

- [ ] La fiche décrit **la même notion que l'indice**. Un mot utilisé dans deux sens a une fiche qui couvre les deux.
- [ ] `niveau` : celui de la **première** apparition du mot dans la branche, merge final compris.
- [ ] `voir_aussi` : seulement des mots de **cette branche**, déjà présents dans une grille (un mot du niveau 3 ne peut pas être cité dans la PR du niveau 1). Citer d'abord des mots **de la même grille** : le cherry-pick offre de préférence une lettre à un mot lié. Écrire `"NULL"`, `"NO"`, `"ON"` et `"OFF"` entre guillemets.
- [ ] `docs` : au moins un lien `https://` vers la page qui parle **de cette notion**, de préférence officielle, ouverte pour vérifier.
- [ ] `defis` : exactement une affirmation `vrai` et une `faux`. `phrase` est **copiée au caractère près** d'une section de la fiche ; la relire si la section change.
- [ ] Sections dans l'ordre : Définition, Analogie, En Java **ou** En pratique, Pièges courants, À retenir.
- [ ] **Pièges courants** : chaque puce est une **erreur à éviter, suivie de la correction**, jamais une idée fausse écrite comme une vérité.
  - À éviter : « Un hit signifie que la donnée est à jour. »
  - Mieux : « Croire que la donnée est à jour : le cache peut contenir une ancienne valeur. »
- [ ] Langages des exemples : `java`, `sql`, `bash`, `yaml`, `dockerfile`, `http`, `json`, `html`, `javascript`, `ini`, `hcl`, `xml`, `properties`, `python`, `text`. Un autre langage s'ajoute à **trois** endroits : `LANGS` dans `scripts/lib/fiches.mjs`, la coloration dans `scripts/lib/markdown.mjs` et la vérification dans `scripts/check-examples.mjs`. Ne pas se rabattre sur `text`, que rien ne vérifie, pour du vrai code.
- [ ] Un exemple Java n'a pas de classe `public`. S'il utilise une bibliothèque, l'ajouter à `scripts/java-libs.mjs` et adapter `needsLibs` dans `scripts/check-examples.mjs`.

**Examens.** Les examens de promotion piochent dans toutes les branches ouvertes, sans rien déclarer. Mais « En code » et « Release finale » ne montrent que du code : il faut au moins 45 notions de la branche avec un extrait à trou, dans leurs indices ou dans `content/examens.json` (`{"branche":"<id>","mot":"…","code":"…"}`, un seul par mot, sans phrase, réponse jamais écrite ailleurs dans l'extrait). Un niveau 3 en code seul suffit.

## 6. Déclarer la branche dans le code (PR 1)

La colonne de droite dit ce qui arrive en cas d'oubli : plusieurs oublis ne font échouer aucun test.

| Fichier | À ajouter | En cas d'oubli |
|---|---|---|
| `src/branches.json` | `id`, `name`, `short`, `branch: "feature/<id>"`, `available: false`, `preview: true`, `color` (et `color2` pour un dégradé). L’ordre du fichier est celui de l'accueil | branche invisible |
| `src/branchlogos.ts` | tracé du logo ; origine et licence dans `THIRD_PARTY_NOTICES.md` | `check:branch` échoue (pas pour la licence) |
| `src/circuitcore.ts`, `shapeOf` | la branche, si sa forme est `tables` ou `chips` | **silencieux** : forme `curves` |
| `src/musiccore.ts`, `TRACKS` et `TEMPO` | la piste et ses 5 tempos, strictement croissants | `check:branch` échoue ; en jeu, la piste de git |
| `src/tracks.ts`, `TRACK_FNS` (et `ECHO` s'il y a un écho) | la fonction de la piste | le typage échoue si `TRACKS` est rempli |
| `scripts/lib/content.mjs`, `CODE_ONLY` | `<id>: [3]` | **silencieux** : niveau 3 non contrôlé |

Tests à compléter :
- [ ] `scripts/lib/gridbranch.test.mjs` : le nombre total de grilles (150 aujourd'hui, 5 de plus par PR de niveau).
- [ ] `scripts/lib/music.test.mjs` : les deux listes de pistes, les tempos, et `ECHO` si besoin.
- [ ] `scripts/lib/branches.test.mjs` : un test pour la branche (couleur, `feature/<id>`, `available: false`, `preview: true`), sur le modèle de Spring Boot.
- [ ] `scripts/lib/circuit.test.mjs` : la forme de la branche.
- [ ] `e2e/nouvelles-branches-develop.spec.ts` : la branche dans `NEW`. Ce test joue la grille 1 du niveau 1 et attend le message `♪ Nouvelle piste : feature/<id>`.

Rien d'autre n'est propre à une branche : git graph de l'accueil, Notions, seuils des grades, examens, Stats, Hotfix, duels et classements se calculent seuls. Les univers du Setup ne dépendent pas des branches.

**Traductions** : rien à faire. Le jeu est en français seulement ; une autre langue aura ses propres grilles aux mêmes emplacements (#526).

## 7. Vérifier (à chaque PR)

**Mots partagés** : tout mot présent dans une autre branche se déclare dans `scripts/lib/contenu.test.mjs`, avec la première grille de **chaque** branche, triées par ordre alphabétique. Un mot déjà déclaré se complète, il ne s'ajoute pas une deuxième fois. Le test qui échoue donne la liste exacte.

Dans cet ordre :

```bash
npm run grids                                # commiter src/grids
npm run grids:sql                            # commiter supabase/grids.sql et la migration *_grids.sql
FICHES_STRICT=1 npm run validate
npm run check:branch -- <id>                 # ce que la validation ne voit pas ; corriger les ✗, relire les ⚠
npm run java-libs                            # une fois, si la branche a des exemples Java
ONLY_THEME=<id> npm run check:examples
npm run test:unit && npm run typecheck
```

Ne jamais modifier à la main `src/grids/`, `supabase/grids.sql` ni une migration déjà fusionnée. Si les grilles changent encore avant la fusion, supprimer la migration `*_grids.sql` **de cette PR** puis relancer `npm run grids:sql`. Ne pas toucher à `GRID_VERSION` : il sert quand les points d'une grille existante changent.

**Jouer la branche avant la PR.** Tant que la branche est en `preview`, la CI ne joue que la grille 1 du niveau 1. Passer `available` à `true` **en local, sans le commiter**, puis :

```bash
npx vite build
npx playwright test --trace off --project=ordinateur grilles -g "<id>-"
npx playwright test --trace off --project='balayage-*' -g "grille <id>-"
```

Ces tests ne jouent que la **grille 1** de chaque niveau. Les grilles 2 à 5 sont contrôlées par `validate` et `check:branch`, puis jouées sur le site de test.

## 8. Relire tout le contenu (avant de fusionner chaque niveau)

Un sondage ne suffit pas : les grilles Spring, rédigées par un modèle léger et relues par sondage, ont demandé 87 corrections et environ 650 pièges à reformuler après la fusion. **Chaque entrée est relue par quelqu'un d'autre que son auteur**, avec un modèle plus fort que celui qui a rédigé. Méthode et format des remarques : `audit-grilles/CONSIGNES.md` dans les fichiers du projet.

- [ ] **Exactitude** de chaque définition, variante, fait, fiche et extrait : un senior ne doit rien pouvoir contester. Au moindre doute, vérifier dans la documentation officielle.
- [ ] **Une seule réponse possible** de cette longueur, y compris face aux autres mots de la grille.
- [ ] **Trous** : remplacer `___` par la réponse et relire la phrase ou le code.
- [ ] **Fuites** : ni la réponse ni sa racine dans l'indice.
- [ ] **Fiche** : même notion que l'indice, pièges écrits comme des erreurs à éviter, lien qui parle du sujet.
- [ ] **Niveau** : 1 = définition directe, 2 = ce qui distingue deux notions, 3 = code.
- [ ] À 360 px, la définition la plus longue et les blocs de code restent lisibles.

Dans la PR, dire ce qui a été relu, ce qui ne l'a pas été, et pourquoi chaque ⚠ gardé l'est.

Après la fusion, l'**audit quotidien des grilles** relit ce qui a changé dans `content/` et ajoute ses remarques à la page « Relecture des grilles ». Il ne remplace pas cette étape.

## 9. Ouvrir aux joueurs (PR 4)

- [ ] Momo a donné son accord pour l'ouverture. Il ne joue que quelques grilles : son essai ne valide pas le contenu, l'étape 8 s'en charge.
- [ ] `src/branches.json` : `"available": true`, et retirer `preview`.
- [ ] `scripts/lib/branches.test.mjs` : la branche est ouverte.
- [ ] `CHANGELOG.md` : une ligne `- feat:` sous `## Upcoming`, en anglais, pour les joueurs.
- [ ] **Seuils des grades** : ils suivent la taille du catalogue des branches ouvertes, donc ils montent à l'ouverture. Avec 490 notions de plus, Alternant·e passe de 60 à 70 et Junior de 150 à 160. Un grade obtenu reste acquis, mais un examen ouvert et pas encore passé peut se refermer : le dire à Momo. Un examen refusé demande aussi 9 grilles au lieu de 8 avant un nouvel essai.
- [ ] Tests qui attendent l'ancien seuil, à mettre à jour : `e2e/appbar.spec.ts`, `e2e/grades.spec.ts`, `e2e/onboarding.spec.ts`, `e2e/profil-boss.spec.ts`, `e2e/stagiaire-mobile.spec.ts`. Aucun texte du jeu ne doit écrire un seuil en dur.
- [ ] `npm run check:branch -- <id>` sans erreur, puis CI entière verte. C'est la première fois que toute la CI joue cette branche.

Si une release part avant cette PR, les joueurs voient déjà le nom de la branche sur l'accueil avec « 🔒 bientôt » : le signaler à Momo avant la release.

À la release, vérifier que la migration `*_grids.sql` est appliquée en production (voir [`supabase/README.md`](../supabase/README.md)) : sans elle, les scores de la nouvelle branche sont refusés par le classement.
