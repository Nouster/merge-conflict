# Grilles croisées

Outil de la refonte des grilles (#615) : il choisit et place les mots ensemble pour obtenir beaucoup plus de croisements. Une grille l'utilise dès que son fichier de contenu a un champ `layout` ; les autres gardent le placement d'origine (`"dense": true`).

Les commandes n'affichent aucun mot, seulement des mesures : le propriétaire du jeu y joue et ne veut rien voir avant. Un exemple montré utilise des mots inventés.

## La cible

Vérifiée par `npm run validate` pour chaque grille avec `layout` (constantes `CROSSED` dans `scripts/lib/crossed.mjs`).

| Règle | Valeur |
|---|---|
| Mots | 30 à 34 (32 visés) |
| Taille | 13 colonnes et 19 lignes au plus |
| Remplissage | 45 % au moins |
| Croisements (cases partagées par deux mots) | 42 au moins |
| Mots à 3 ou 4 croisements, les cascades courantes | 16 au moins |
| Mots à 5 ou 6 croisements, qui restent rares | 1 ou 2 |
| Mots à un seul croisement | 2 au plus |
| Croisements d'un mot | 6 au plus (dernier palier du barème) |
| Cases spéciales, grilles 3, 4 et 5 de chaque niveau | 2 mots au moins, à 2 ou 3 croisements, qui ne se croisent pas et ne croisent aucun mot relié à 4 mots ou plus |

Les règles existantes restent : un seul mot de plus de 10 lettres, aucune suite de lettres imprévue, mot verrouillé du niveau 1 ([`mot-verrouille.md`](mot-verrouille.md)).

Pourquoi 19 lignes : à 17, avec une centaine de notions de niveau 1, les grilles restent à 39 ou 41 croisements ; à 19, les 5 passent.

## 1. Répartir une branche

```bash
npm run grids:plan -- <branche> --level 1 --notions <fichier>
```

Les grilles d'un niveau sont composées **ensemble** : elles se partagent les notions, au lieu de laisser les restes à la dernière. Compter quelques minutes par niveau. La commande ne change aucune grille : elle écrit une proposition dans `.cache/plan-<branche>.json` (hors dépôt, et qui contient les réponses). Même graine, même proposition.

| Option | Rôle | Par défaut |
|---|---|---|
| `--level` | ne composer que ce niveau ; les grilles des autres niveaux qui ont déjà un `layout` comptent dans les apparitions. Faire le 1, puis le 2, puis le 3 | tous les niveaux |
| `--notions` | réserve de notions, `{ "notions": [{ "mot", "niveau", "statut", "grappe", "confusables" }] }` | les notions des grilles actuelles |
| `--words` | mots par grille | 32 |
| `--uses` | apparitions d'une notion dans la branche, au plus | 3 |
| `--level-uses` | apparitions d'une notion dans les grilles composées ensemble (1 : aucun mot répété d'une grille à l'autre) | comme `--uses` |
| `--seed`, `--steps` | autre tirage, recherche plus longue | 1, 40000 |

- Une notion ne paraît jamais avant son niveau. Celles qui restent sans grille sont listées dans `unused` ; les notions de statut `nouvelle` cèdent la place aux autres.
- Chaque grille garde son merge final, dont les lettres sont présentes, et son nom de branche. Ni l'un ni l'autre n'est un mot de la grille.
- À croisements presque égaux, la recherche préfère les mots actuels de la grille et les croisements entre mots d'une même `grappe` (ou liés par `voir_aussi`), et évite de croiser deux `confusables`. Le thème, la part de révisions et la difficulté restent à relire.
- Trop peu de notions pour remplir un niveau : la commande s'arrête et donne les nombres.
- `✗` devant une grille : elle est sous la cible. Essayer d'autres `--seed`. Il faut environ 130 notions disponibles par grille pour être à l'aise, une centaine au moins.

Pour chaque grille du plan : `layout` (les mots et leur place), `kept` (mots déjà dans cette grille), `fresh` (première apparition dans la branche), `stats` et `errors`.

## 2. Écrire le contenu

Dans le fichier de contenu, écrire les mots de la grille avec leurs définitions, retirer `"dense": true` et recopier `layout` :

```json
"layout": [
  "0 3 down BADELUMI",
  "2 1 across RODAMI"
]
```

Chaque ligne se lit « ligne, colonne, sens, mot », à partir de 0.

## 3. Changer un mot

Modifier `words`, puis replacer la grille. La commande repart du placement enregistré, réécrit `layout` et ne touche à rien d'autre ; si la cible n'est pas atteinte, elle laisse le fichier inchangé.

```bash
npm run grids:place -- <identifiant de grille>
npm run grids        # écrit src/grids
npm run validate
```
