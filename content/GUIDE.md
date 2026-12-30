# Guide de qualité du contenu

Les règles que suivent chaque grille, chaque définition, chaque « Le savais-tu ? » et chaque fiche notion. Elles valent pour les nouvelles branches comme pour la densification des grilles existantes. Décidées à la réunion « Contenu du jeu » du 7 décembre 2026 (#180).

L'objectif du jeu : **apprendre en s'amusant, quel que soit le niveau**. Le joueur se rappelle une notion (la définition), reçoit un retour immédiat, puis la fiche lui explique ce qu'il vient de trouver. Le contenu sert ces trois moments.

La colonne « Vérifié par » dit si `npm run validate` (`scripts/validate.mjs`) contrôle déjà la règle, ou si elle repose sur la relecture.

## 1. Forme d'une grille

Toutes les grilles sont des **grilles croisées** (champ `layout`) : 30 à 34 mots (32 visés), 13 colonnes et 19 lignes au plus, 45 % rempli, 42 croisements au moins. Cible complète et outil : [`docs/grilles-croisees.md`](../docs/grilles-croisees.md). *Vérifié.*

- **Presque que des notions nouvelles : 2 notions déjà vues dans la branche au plus par grille.** Une notion nouvelle a sa fiche ; une notion révisée réutilise sa fiche mais **change de définition** (angle : code, contraste, symptôme ou usage) et reste compréhensible comme première rencontre, car les grilles d'un niveau ouvert se jouent dans n'importe quel ordre. Un mot paraît **au plus 3 fois dans une branche** et une seule fois par grille. Pas de mot de liaison sans fiche. *Vérifié : fiche obligatoire pour chaque réponse (`FICHES_STRICT=1` en CI) et limite de répétition par branche (`npm run test:unit`).*
- **Réponses de 3 à 10 lettres**, avec **au plus un mot plus long par grille**, jamais plus de 13 lettres (la limite de 13 colonnes). Le merge final suit la même limite de 13 lettres. Majuscules sans accent ni espace (`CHERRYPICK`). **En anglais par défaut** (une réponse en français s'ajoute à la liste de [`src/lang.ts`](../src/lang.ts), qui affiche le badge FR) ; synonymes et abréviations courants admis, une seule forme par grille. *Vérifié : majuscules sans accent, un seul mot de plus de 10 lettres par grille, 13 lettres au plus (mots et merge final).*
- Pas de mot en double dans une grille. *Vérifié.*
- **Chaque mot est dans le périmètre de sa branche** : voir [`PERIMETRES.md`](PERIMETRES.md). L'indice aussi : lu seul, il doit faire reconnaître la branche ; une définition qui irait partout ne suffit pas. *Relecture, mot par mot ; les mots déjà refusés sont vérifiés (`npm run test:unit`).*
- **3 ou 4 grappes de notions liées** : les mots qui se croisent appartiennent à la même famille (par exemple PUSH, PULL, FETCH, REMOTE). Le joueur retient quelques familles, pas 32 mots isolés.
- **Le premier mot d'une grille est facile** : il lance le joueur et lui donne des lettres.
- **Un rythme dans la grille** : en plus du premier mot, 2 ou 3 mots faciles « d'ancrage » répartis dans la grille (un par grappe) pour relancer le combo après un mot difficile. Éviter que 3 mots difficiles se croisent.
- Un mot déjà présent dans une autre branche n'est gardé que si l'angle diffère vraiment (définition d'un côté, code de l'autre), sinon on le remplace pour élargir le vocabulaire.
- Le merge final (mot mystère) est une notion centrale de la grille, avec sa fiche. Il se devine à partir du thème de la grille avec environ la moitié de ses cases dorées, pour que le bonus de merge anticipé soit vraiment atteignable, et ce n'est pas un mot déjà présent dans la grille. *Fiche : vérifié.*
- **Chaque grille a un nom de branche** (champ `branch`, `<type>/<sujet>`) choisi d'après son contenu. Types : `feat`, `fix` (seulement pour les bugs, erreurs, attaques ou réparations), `docs`, `test`, `perf`, `refactor`, `chore`, `ci`, `build`. Minuscules ASCII, 13 caractères au plus (sauf la grille 1 du niveau 1), unique dans le thème, jamais une réponse ni le merge final de la grille. *Vérifié (sauf le choix du type).*

## 2. Progression par niveau

Un seul paramètre durcit d'un niveau à l'autre : la notion, la forme de la définition ou le retour sur les erreurs. Jamais les trois à la fois.

| Niveau | Objectif (Bloom) | Forme des définitions | Exemple |
|---|---|---|---|
| 1 · se souvenir | reconnaître et nommer | définition directe, de manuel | « Envoyer ses commits vers le dépôt distant. » → PUSH |
| 2 · distinguer | séparer des notions voisines | définition contrastive : le critère qui distingue | « Relation « a un » : la partie survit au tout. » → AGREGATION |
| 3 · appliquer / analyser | utiliser la notion en situation | code, symptôme, sortie de commande | « `git ___ a1b2c3` : annuler un commit en créant un commit inverse. » → REVERT |

**Code seul (#555)** : au niveau 3 de Git, POO et SQL (`CODE_ONLY` dans `scripts/lib/content.mjs`) et de toute nouvelle branche, chaque définition et chaque variante Hotfix est un extrait de code, de configuration, de log ou de terminal, sans phrase ni commentaire : 1 à 4 lignes, 38 caractères par ligne au plus, `___` à la place de la réponse. Une notion qui ne s'écrit pas en code est remplacée. La définition du merge final reste une phrase. *Vérifié (forme, `___`, longueur).* Dans les autres branches, au moins 8 définitions sur 10 en code, symptôme ou sortie de commande.

## 3. Définitions

Une bonne définition est **exacte, univoque, autoportante, et apprend quelque chose**.

| Règle | Vérifié par |
|---|---|
| **Une seule réponse possible** de cette longueur. Tester : un synonyme ou un autre mot de la grille colle-t-il ? | relecture |
| **Elle porte la notion, pas une anecdote** : ce que fait le concept ou pourquoi il existe. Les dates, records et noms propres vont dans « Le savais-tu ? ». | relecture |
| **90 caractères maximum** (hors définitions en code seul, voir § 2). | vérifié pour une définition sans code (`npm run test:unit`) |
| **Même langage que la fiche** : Java en POO, Patterns et Tests ; SQL en SQL ; HTTP/JSON en Web/API ; bash, YAML, Dockerfile en Git et DevOps ; pour une nouvelle branche, ceux choisis au cadrage. | relecture |
| Exacte pour le langage cité ; un senior ne doit rien pouvoir contester. | relecture |
| Ne contient pas la réponse ni sa racine. | `npm run check:branch -- <branche>` |
| Pas de négation seule (« Ce qui n'est pas… »). | relecture |
| Le code s'écrit entre `accents graves` ; `___` marque le mot manquant. | relecture |
| Non vide. | vérifié |
| **Indice à trou** : mise à la place de `___`, la réponse, telle qu'écrite dans la grille, donne une phrase correcte, dans sa langue. Une réponse anglaise ne remplit pas une phrase française (« l'___ de travail » appelle « arbre », pas TREE) : écrire l'expression anglaise (« working ___ ») ou retirer le trou. Vérifier aussi l'article, le genre, le nombre et la conjugaison. La règle vaut pour la définition et la variante. Le « Le savais-tu ? » s'affiche après la réponse : il n'a **jamais** de `___`. | article, élision et `___` dans le « Le savais-tu ? » par `npm run validate` ; langue et sens à la relecture |

**À éviter**, avec leur correction :

| Mot | À éviter | Pourquoi | Mieux |
|---|---|---|---|
| JUNIT | « Le framework de tests le plus utilisé en Java. » | teste la popularité, pas la notion | « `import org.___.jupiter.api.Test;` » |
| INSTANCE | « Synonyme d'objet, vu depuis sa classe. » | OBJET est dans la même grille : deux réponses | « Chaque `new Chien()` en produit une nouvelle. » |

**Paires confusables** (SURCHARGE / REDEFINITION, COMPOSITION / AGREGATION…) : la définition contient le critère qui les distingue. Les bulles et cartes de comparaison viennent de la liste des confusions (#185).

**Variante Hotfix** : chaque mot a une deuxième définition (#177), au même niveau de difficulté mais sous un autre angle (code, situation, contraste), pour que le joueur reconnaisse la notion et pas la phrase. Elle suit les mêmes règles, diffère de la définition principale et **n'est jamais plus difficile** qu'elle : le chrono du Hotfix ajoute déjà la pression.

**Extraits des examens** (`examens.json`) : les examens « En code » et « Release finale » ne montrent que du code. Un extrait par mot, avec un seul sens possible, `___` à la place de la réponse, aucune phrase, et la réponse jamais écrite ailleurs dans l'extrait.

## 4. « Le savais-tu ? »

- Une ou deux phrases, **courtes et surprenantes**, vraies et vérifiables. *Présence : vérifié.*
- **Environ la moitié expliquent un pourquoi ou un piège** : pourquoi la notion existe, l'erreur classique, ce qui change d'un langage à l'autre. L'autre moitié peut être de la culture (histoire, chiffre marquant).
- Ne contredit pas la fiche, ne la recopie pas, n'introduit pas de terme non expliqué.

## 5. Fiches notions

Structure vérifiée par le validateur (voir le `README.md`) : en-tête YAML, puis Définition, Analogie, En Java (ou En pratique), Pièges courants, À retenir. *Vérifié : en-tête, sections dans l'ordre, bloc de code, liens `voir_aussi`, liens `https://`. Les exemples sont compilés ou relus par `npm run check:examples`.*

Règles de relecture :

- **Fiches de niveau 1 courtes** : définition en 2 phrases, exemple de 10 lignes au plus, 2 pièges, 2 ou 3 points à retenir.
- **Définition** : le concept et son « pourquoi », l'idée clé en gras.
- **Analogie** : une scène concrète du quotidien ; dire où elle s'arrête si elle peut tromper.
- **Exemple** : minimal (30 lignes au plus), un commentaire sur la ligne qui montre la notion.
- **Pièges courants** : les vraies erreurs des débutants, chacune **écrite comme une erreur et suivie de sa correction** (« Croire que la donnée est à jour : le cache peut contenir une ancienne valeur. »), jamais comme une vérité (« La donnée est à jour. »).
- **À retenir** : 2 à 4 puces, rappelables en 10 secondes.
- **`voir_aussi`** : les notions voisines **et** les notions confusables, d'abord celles de la même grille (le cherry-pick leur offre des lettres).

## 6. Fabriquer une grille

Le parcours complet, de la réserve de notions à la PR, est dans [`docs/nouvelle-branche.md`](../docs/nouvelle-branche.md) ; la composition et le changement d'un mot, dans [`docs/grilles-croisees.md`](../docs/grilles-croisees.md). Repères de temps de jeu à mesurer sur le site de test : 70 à 85 % des mots trouvés sans debug ◆.

## 7. Grille du jour

Les grilles du jour (#748) ont leur propre réserve : `content/daily/<techno>.json` (80 mots, 4 merges finals et 4 placements par techno). Mêmes règles d'indices et de « Savais-tu » (§ 3 et 4), niveaux 1 et 2, sans fiche notion ni variante Hotfix. `easy: true` marque un mot facile : 4 au moins par grille.

- **Un mot de cette réserve ne sert nulle part ailleurs dans le jeu**, et inversement. Une branche qui en a besoin le remplace d'abord dans la réserve. *Vérifié (`npm run test:unit`).*
- Après une correction d'indice : `npm run daily`. Pour recomposer les 4 grilles d'une techno : `npm run daily:compose -- <techno>`, puis `npm run daily` et une relecture.
