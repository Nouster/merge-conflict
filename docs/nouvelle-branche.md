# Nouvelle branche : mode d'emploi

Document de référence unique pour ajouter une branche au jeu : **3 niveaux, 5 grilles par niveau, une fiche par notion**. Suivre les étapes dans l'ordre. Les règles d'écriture (définitions, « Le savais-tu ? », fiches) sont dans [`content/GUIDE.md`](../content/GUIDE.md) et ne sont pas recopiées ici : **le lire en entier avant d'écrire**.

`<id>` désigne l'identifiant de la branche, par exemple `spring`. Modèle à suivre : la branche Spring Boot (`content/spring/`, `content/fiches/spring/`, PR #341, #343 et #344).

| Contenu attendu | Niveau 1 | Niveau 2 | Niveau 3 | Total |
|---|---|---|---|---|
| Grilles | 5 | 5 | 5 | 15 |
| Mots par grille | 14 | 16 | 18 | 240 placements |
| Notions nouvelles, grille 1 | 14 | 16 | 18 | |
| Notions nouvelles, grilles 2 à 5 (environ 60 %) | 8 ou 9 | 9 ou 10 | 10 ou 11 | 155 à 190 fiches, merges finaux compris |

## 1. Avant d'écrire : ce que Momo valide

Rien ne se développe avant ces deux accords.

- [ ] **Identité**, sur une maquette (ordinateur et téléphone) :
  - `id` : **lettres minuscules seulement**, sans accent, chiffre ni tiret (l'adresse `#/<id>/1` ne reconnaît rien d'autre). `home`, `init` et `hotfix` sont pris ;
  - nom complet et nom court (8 caractères au plus, comme les plus longs aujourd'hui) ;
  - **couleur** : un seul code `#rrggbb`, différent des autres branches, contraste d'au moins 4,5:1 sur le fond `#0d1117` ;
  - **logo** 24×24 d'une seule couleur, **emblème** des stickers (1 à 3 caractères), **forme du circuit** (`curves`, `tables` ou `chips`), **musique**.
- [ ] **Plan des notions** : les 15 grilles avec leur titre, leurs mots nouveaux, leurs mots révisés, leurs 3 ou 4 grappes et leur merge final. Modèle : `pedagogie/spring-boot/plan-branche-spring-boot.md` dans les fichiers du projet.

Pour Java, Python et IA, un **dégradé de deux couleurs** est prévu (décision du 23/12/2026), mais le code n'accepte qu'une couleur : il faut d'abord un ticket de développement à part.

Vérifier dès le plan :
- les mots déjà pris par d'autres branches : `grep -rl '"answer": "MOT"' content/` ;
- chaque lettre du merge final existe dans les mots de sa grille, autant de fois qu'il le faut ;
- le merge final n'est pas un mot de sa grille ;
- aucun mot n'est prévu plus de 3 fois dans la branche, ni deux fois dans une grille.

## 2. Tickets et pull requests

Tickets et PR en anglais, assignés à `Nouster`, label `contenu` et `feature`, milestone de la branche. Une PR par ligne, dans l'ordre, chacune fusionnée avant de commencer la suivante :

| PR | Contenu | Patch note |
|---|---|---|
| 1 | Niveau 1 et toute l'étape 5 (code), avec `"available": false, "preview": true` | label `no-changelog` |
| 2 | Niveau 2 | label `no-changelog` |
| 3 | Niveau 3 | label `no-changelog` |
| 4 | Ouverture aux joueurs (étape 7), **après l'accord de Momo** | une ligne `- feat:` |

`preview` rend la branche jouable sur le site de test seulement. Les patch notes ne parlent jamais du site de test, d'où le label sur les trois premières PR.

## 3. Écrire les grilles

- Grille 1 : `content/<id>/niveau-N.json`. Grilles 2 à 5 : `content/<id>/niveau-N/grille-K.json`. Elles deviennent `<id>-N` et `<id>-N-K`.

```json
{
  "theme": "<id>",
  "level": 1,
  "title": "Démarrer un projet",
  "branch": "feat/demarrer",
  "seed": 1,
  "dense": true,
  "mystery": { "answer": "SPRINGBOOT", "clue": "…", "fact": "…" },
  "words": [
    { "answer": "STARTER", "clue": "…", "alt": ["…"], "fact": "…" }
  ]
}
```

- [ ] `branch` : le nom de branche Git de **chaque** grille, `<type>/<sujet>` choisi d'après son contenu (règles dans `content/GUIDE.md` : 13 caractères au plus sauf la grille 1 du niveau 1, unique dans la branche, jamais une réponse ni le merge final). `npm run validate` refuse une grille sans nom.
- [ ] `"dense": true` partout : sans lui, le nombre de mots, la largeur et le remplissage ne sont pas contrôlés.
- [ ] `alt` : une variante Hotfix par mot, sur les 240 placements.
- [ ] Un mot révisé a une définition **et** une variante différentes de toutes les précédentes. Les grilles d'un niveau se jouent dans n'importe quel ordre : la définition doit se comprendre sans avoir vu les autres.
- [ ] Titre de grille unique dans la branche, 34 caractères au plus (le plus long aujourd'hui).
- [ ] **Paires souvent confondues** : champ `"confusion": { "with": "AUTRE", "hint": "…" }` sur les **deux** mots, et la paire dans `content/confusions.json` avec `"theme": "<id>"`. Copier une paire existante.

Placer les mots avec `npm run grids`. La commande choisit aussi le mot verrouillé des grilles 3, 4 et 5 du niveau 1 ([`mot-verrouille.md`](mot-verrouille.md), partie 3) ; si aucun mot ne convient, changer la graine. En cas d'échec (moins de 45 % rempli, ou plus de 13 colonnes et 17 lignes), chercher une meilleure graine et la recopier dans `seed` :

```bash
node --input-type=module -e '
import { readFileSync } from "node:fs";
import { denseLayout } from "./scripts/lib/grid.mjs";
const { words } = JSON.parse(readFileSync(process.argv[1], "utf8"));
for (let s = 1, n = 0; s <= 400 && n < 5; s++) try { const g = denseLayout(words, s, { seeds: 1 }); n++; console.log(`seed ${s} : ${g.width}×${g.height}, ${Math.round(g.fill * 100)} %`); } catch {}
' content/<id>/niveau-2/grille-4.json
```

La commande s'arrête aux 5 premières graines qui passent, 400 essais au plus (jusqu'à une minute environ). Si rien ne s'affiche, remplacer un mot long ou pauvre en lettres communes. Pour 18 mots, viser 125 à 130 lettres au total.

## 4. Écrire les fiches

Une fiche par mot et par merge final : `content/fiches/<id>/<mot en minuscules>.md`. Modèle court : `content/fiches/spring/bean.md`.

- [ ] `niveau` : celui de la **première** apparition du mot dans la branche, merge final compris.
- [ ] `voir_aussi` : seulement des mots de **cette branche**, déjà présents dans une grille. Un mot du niveau 3 ne peut pas être cité dans la PR du niveau 1. Écrire `"NULL"`, `"NO"`, `"ON"` et `"OFF"` entre guillemets.
- [ ] `docs` : au moins un lien `https://`, de préférence la documentation officielle, ouvert pour vérifier qu'il existe.
- [ ] `defis` : exactement une affirmation `vrai` et une `faux`. `phrase` est **copiée au caractère près** d'une section de la fiche.
- [ ] Sections dans l'ordre : Définition, Analogie, En Java **ou** En pratique, Pièges courants, À retenir.
- [ ] Langages des exemples : `java`, `sql`, `bash`, `yaml`, `dockerfile`, `http`, `json`, `html`, `javascript`, `ini`, `hcl`, `xml`, `properties`, `text`. Un autre langage s'ajoute à **trois** endroits : `LANGS` dans `scripts/lib/fiches.mjs`, la coloration dans `scripts/lib/markdown.mjs` et la vérification dans `scripts/check-examples.mjs`.
- [ ] Un exemple Java n'a pas de classe `public`. S'il utilise une bibliothèque, l'ajouter à `scripts/java-libs.mjs` et adapter `needsLibs` dans `scripts/check-examples.mjs`.

## 5. Déclarer la branche dans le code (PR 1)

La colonne de droite dit ce qui arrive en cas d'oubli : plusieurs oublis ne font échouer aucun test.

| Fichier | À ajouter | En cas d'oubli |
|---|---|---|
| `src/branches.json` | `id`, `name`, `short`, `branch: "feature/<id>"`, `available: false`, `preview: true`, `color`. L'ordre du fichier est celui de l'accueil | branche invisible |
| `src/branchlogos.ts` | tracé du logo ; origine et licence dans `THIRD_PARTY_NOTICES.md` | un test échoue (pas pour la licence) |
| `src/badges.ts`, `EMBLEM` | emblème des stickers | **silencieux** : l'emblème de git s'affiche |
| `src/circuitcore.ts`, `shapeOf` | la branche, si sa forme est `tables` ou `chips` | **silencieux** : forme `curves` |
| `src/musiccore.ts`, `TRACKS` et `TEMPO` | la piste et ses 5 tempos, strictement croissants | **silencieux** : la piste de git joue |
| `src/tracks.ts`, `TRACK_FNS` (et `ECHO` s'il y a un écho) | la fonction de la piste | le typage échoue si `TRACKS` est rempli |

Tests à compléter :
- [ ] `scripts/lib/music.test.mjs` : les deux listes de pistes, les tempos, et `ECHO` si besoin.
- [ ] `scripts/lib/branches.test.mjs` : un test pour la branche (couleur, `feature/<id>`, `available: false`, `preview: true`), sur le modèle de Spring Boot.
- [ ] `scripts/lib/circuit.test.mjs` : la forme de la branche.
- [ ] `e2e/nouvelles-branches-develop.spec.ts` : la branche dans `NEW`. Ce test joue la grille 1 du niveau 1 et attend le message `♪ Nouvelle piste : feature/<id>`.

Rien d'autre n'est propre à une branche : accueil, Notions, grades, stickers, Stats, Setup, Hotfix, duels et classements se calculent seuls.

## 6. Vérifier (à chaque PR)

**Mots partagés** : tout mot présent dans une autre branche se déclare dans `scripts/lib/contenu.test.mjs`, avec la première grille de **chaque** branche, triées par ordre alphabétique. Un mot déjà déclaré se complète, il ne s'ajoute pas une deuxième fois. À ne faire que si l'angle diffère vraiment.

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

Ne jamais modifier à la main `src/grids/`, `supabase/grids.sql` ni une migration déjà fusionnée. Si les grilles changent encore avant la fusion, supprimer la migration `*_grids.sql` **de cette PR** puis relancer `npm run grids:sql`.

**Jouer la branche avant la PR.** La CI ne joue que les branches ouvertes : tant que la branche est en `preview`, ses niveaux 2 et 3 ne sont joués par aucun test. Passer `available` à `true` **en local, sans le commiter**, puis :

```bash
npx vite build
npx playwright test --trace off --project=ordinateur grilles -g "<id>-"
npx playwright test --trace off --project='balayage-*' -g "grille <id>-"
```

Ces tests ne jouent que la **grille 1** de chaque niveau. Les grilles 2 à 5 sont contrôlées par `validate` et `check:branch`, puis jouées à la main sur le site de test.

**Relecture**, que rien n'automatise :
- [ ] exactitude de chaque définition, fait et fiche : un senior ne doit rien pouvoir contester. Vérifier dans la documentation officielle au moindre doute ;
- [ ] une seule réponse possible, y compris face aux autres mots de la grille ;
- [ ] premier mot facile, grappes, niveau 3 à 8 définitions sur 10 en code, symptôme ou sortie de commande ;
- [ ] à 360 px, la définition la plus longue et les blocs de code restent lisibles.

## 7. Ouvrir aux joueurs (PR 4)

- [ ] Momo a joué les 3 niveaux sur le site de test et donné son accord. Repères : 70 à 85 % des mots trouvés sans debug ◆ ; 15 à 20 minutes au niveau 1, 20 à 25 au niveau 2, 25 à 30 au niveau 3.
- [ ] `src/branches.json` : `"available": true`, et retirer `preview`.
- [ ] `scripts/lib/branches.test.mjs` : la branche est ouverte.
- [ ] `CHANGELOG.md` : une ligne `- feat:` sous `## Upcoming`, en anglais, pour les joueurs.
- [ ] `npm run check:branch -- <id>` sans erreur, puis CI entière verte. C'est la première fois que toute la CI joue cette branche.

Si une release part avant cette PR, les joueurs voient déjà le nom de la branche sur l'accueil avec « 🔒 bientôt » : le signaler à Momo avant la release.

À la release, vérifier que la migration `*_grids.sql` est appliquée en production (voir [`supabase/README.md`](../supabase/README.md)) : sans elle, les scores de la nouvelle branche sont refusés par le classement.
