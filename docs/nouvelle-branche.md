# Nouvelle branche : liste complète

Document de référence unique pour ajouter une branche au jeu (par exemple Web/API, Sécurité, Infrastructure as Code). Il remplace la checklist recopiée dans chaque ticket de branche : les tickets renvoient ici. Les règles de qualité détaillées (forme des grilles, définitions, « Le savais-tu ? », fiches) restent dans [`content/GUIDE.md`](../content/GUIDE.md).

Une branche n'est ouverte aux joueurs (`available: true`) que lorsque toutes les cases ci-dessous sont cochées.

## 0. Avant de commencer

- [ ] Le **design est validé** : couleur et musique approuvées sur une maquette (canvas « Merge Conflict · maquette des animations », bureau et téléphone). Pas de développement avant.
- [ ] Le **ticket** existe, en anglais, avec le label `contenu`, la milestone de la branche et assigné à `Nouster`. Il renvoie vers ce document.
- [ ] La **liste des notions** est fixée : 14, 16 et 18 mots par niveau, groupés en 3 ou 4 grappes de notions liées, ordonnées par prérequis.

## 1. Contenu : grilles (par niveau 1, 2, 3)

Fichier : `content/<thème>/niveau-N.json`. Une branche qui a **plusieurs grilles par niveau** garde ce fichier comme grille 1 et met les suivantes dans `content/<thème>/niveau-N/grille-K.json` (K ≥ 2) : voir « Plusieurs grilles par niveau » plus bas.

- [ ] **14 mots au niveau 1, 16 au niveau 2, 18 au niveau 3.**
- [ ] Réponses de **3 à 10 lettres**, avec **au plus un mot plus long par grille**, jamais plus de **13 lettres** (limite de 13 colonnes). Majuscules sans accent ni espace.
- [ ] Chaque mot est une **notion nouvelle**, avec sa fiche.
- [ ] **3 ou 4 grappes** de notions liées qui se croisent.
- [ ] Un **premier mot facile** et 2 ou 3 mots faciles d'ancrage répartis dans la grille.
- [ ] Progression : niveau 1 se souvenir, niveau 2 distinguer, niveau 3 appliquer / analyser (au moins 8 définitions sur 10 en code, symptôme ou sortie de commande).
- [ ] Un mot déjà présent dans une autre branche n'est gardé que si l'angle diffère vraiment.
- [ ] Chaque mot a : `clue` (90 caractères maximum, une seule réponse possible), `fact` (« Le savais-tu ? », une ou deux phrases) et `alt` (variante Hotfix, même difficulté, autre angle, jamais plus dure que la définition).
- [ ] **Merge final** par niveau (`mystery`) : une notion centrale avec sa fiche, absente de la grille, devinable à partir du thème avec environ la moitié de ses cases dorées, et respectant la limite de 13 lettres.
- [ ] Définitions dans le **même langage que la fiche** (Java en POO, SQL en SQL, HTTP/JSON en Web/API, bash, YAML, Dockerfile en Git et DevOps).
- [ ] `npm run grids` place les mots en format dense : 13 colonnes au plus, 17 lignes au plus, **remplissage ≥ 45 %**. Changer le `seed` si besoin. La grille générée `src/grids/<thème>-N.json` (`<thème>-N-K.json` pour une grille K ≥ 2) est committée.

### Plusieurs grilles par niveau (#260)

- Grille 1 : `content/<thème>/niveau-N.json`, inchangé, identifiant `<thème>-N`. Grilles 2 et suivantes : `content/<thème>/niveau-N/grille-K.json`, identifiant `<thème>-N-K`, générée dans `src/grids/<thème>-N-K.json` avec un champ `grid`. Le numéro vient du nom du fichier ; `theme` et `level` du dossier. `niveau-N/grille-1.json` est accepté seulement si `niveau-N.json` n'existe pas.
- Même format de fichier que la grille 1 (titre, `seed`, `dense`, `mystery`, `words`).
- **Un mot peut figurer dans plusieurs grilles de la même branche** (révision espacée, avec une autre définition) : au plus une fois par grille et **3 fois par branche** (le merge final ne compte pas). Sa fiche est unique et porte le niveau de sa première apparition. `npm run validate` vérifie ces règles et que chaque grille générée correspond à son fichier.
- Dans le jeu, seule la grille 1 de chaque niveau est jouable pour l'instant ; les autres grilles sont chargées (`ALL_GRIDS`, `gridsOf`) en attendant leur écran.
- Pièges YAML dans `voir_aussi` des fiches : `NULL`, `NO`, `ON`, `OFF` s'écrivent entre guillemets (`"NULL"`).

## 2. Contenu : fiches notions

Dossier : `content/fiches/<thème>/`, un fichier par mot et par merge final.

- [ ] En-tête YAML : `mot`, `titre`, `niveau`, `voir_aussi` (voisines et confusables), `docs` (liens `https://`).
- [ ] Sections dans l'ordre : Définition, Analogie, En pratique (ou En Java selon la branche), Pièges courants, À retenir.
- [ ] Fiches de niveau 1 courtes : définition de 2 phrases, exemple de 10 lignes au plus, 2 pièges, 2 ou 3 points à retenir.
- [ ] Exemple de 30 lignes au plus, avec un commentaire sur la ligne qui montre la notion.
- [ ] Pièges courants : de vraies idées fausses de débutants.
- [ ] **2 affirmations vrai / faux** par fiche (`defis` : une `vrai`, une `faux`, avec `explication`), dès que #214 est livré.
- [ ] `FICHES_STRICT=1 npm run validate` est vert : aucun mot de grille sans fiche.

## 3. Contenu : confusions et vérification

- [ ] Les paires confusables de la branche sont ajoutées à `content/confusions.json` (#206), avec un libellé de code dans le langage de la branche.
- [ ] `npm run check:examples` passe. Les langages d'exemple de la branche sont ajoutés à `scripts/check-examples.mjs` (par exemple `http`, `json`, `yaml`, `bash`, `ini`, `hcl`, `javascript`).
- [ ] `npm run validate` est vert.
- [ ] Relecture pédagogique avec `content/GUIDE.md`, sections 1 à 5.

## 4. Code

- [ ] Entrée dans `src/branches.json` : `id`, `name`, `short`, `branch` (`feature/<id>`), `color` (distincte des couleurs existantes, validée sur la maquette) et `available: false` jusqu'à la fin de cette liste.
- [ ] La couleur n'est **jamais le seul repère** : le nom de la branche reste à côté de chaque voie et de chaque nœud du graphe.
- [ ] **Logo** (#475) : un tracé 24×24 d'une seule couleur dans `src/branchlogos.ts`, repris sur toutes les puces de la branche (page Notions), avec son origine et sa licence dans `THIRD_PARTY_NOTICES.md`. Un test échoue s'il manque.
- [ ] **Musique** (#221) : une piste dans `src/tracks.ts`, ses 5 tempos dans `src/musiccore.ts` (`TRACKS`, `TEMPO`), selon les paliers de combo validés sur la maquette. Le toast `♪ Nouvelle piste : feature/<id>` s'affiche à la première ouverture. Sans piste, une branche inconnue retombe sur la piste git.
- [ ] Rien d'autre n'est à faire par branche : graphe d'accueil, page Notions (sélecteur, onglets de niveau, puces, pipeline), grades (#170), tirages Hotfix (#173), historique des mots (#176) et compteurs de notions sont calculés. À vérifier tout de même sur le site de test (`https://develop.merge-conflict-develop.pages.dev/`).

## 5. Tests et QA

- [ ] **Unitaires** : les tests de musique listent la nouvelle piste et ses tempos ; les tests de contenu restent verts.
- [ ] **Playwright** (bureau et téléphone) : la branche apparaît sur l'accueil et sur la page Notions ; un niveau peut être terminé (écran de fin, merge final) ; le toast s'affiche à la première ouverture.
- [ ] **QA sweep** (`npm run test:sweep`) : vert sur les 5 tailles d'écran.
- [ ] **Contrôle manuel à 360 px** : la définition la plus longue est lisible dans la barre d'indice, la grille de 13 colonnes se joue au clavier, les fiches et les blocs de code restent lisibles.
- [ ] **Test chronométré** de chaque niveau sur le site de test (`https://develop.merge-conflict-develop.pages.dev/`) : 70 à 85 % des mots trouvés sans jeton ; environ 15 à 20 minutes au niveau 1, 20 à 25 au niveau 2, 25 à 30 au niveau 3.
- [ ] Réduction des animations respectée (pas de rebond ni de flottement).

## 6. Versions et publication

- [ ] Une ligne `- feat:` sous `## Upcoming` dans `CHANGELOG.md`, écrite pour les joueurs. `npm run check:changelog` est vert.
- [ ] `available` passe à `true` dans `src/branches.json` une fois toutes les cases ci-dessus cochées.
- [ ] Branche de travail `content/<n>-<sujet>` (ou `feat/<n>-…` pour le code), pull request vers `develop` avec `Closes #<n>`, labels et milestone du ticket, assignée à `Nouster`.
- [ ] CI verte, puis fusion vers `develop`. La mise en production passe par la branche `release/vX.Y.Z` avec l'accord du propriétaire.

## Référence rapide

| Étape | Commande ou fichier |
|---|---|
| Grilles | `content/<thème>/niveau-N.json` (+ `niveau-N/grille-K.json`), puis `npm run grids` |
| Fiches | `content/fiches/<thème>/*.md` |
| Vérifier | `npm run validate`, `npm run check:examples`, `npm run check:changelog` |
| Branche dans le jeu | `src/branches.json`, `src/tracks.ts`, `src/musiccore.ts` |
| Tests | `npm run test:sweep`, Playwright, 360 px |
| Notes de version | `CHANGELOG.md`, section `## Upcoming` |
