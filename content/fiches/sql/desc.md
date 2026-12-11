---
mot: DESC
titre: DESC
niveau: 1
voir_aussi: [ASC, LIMIT, MAX]
docs:
  - titre: Documentation SQLite – SELECT (ORDER BY)
    url: https://www.sqlite.org/lang_select.html#orderby
defis:
  - affirmation: "`ORDER BY a DESC, b` trie aussi `b` en décroissant."
    reponse: faux
    explication: "`DESC` ne vaut que pour `a` ; `b` est trié en croissant."
    phrase: "Croire que `DESC` vaut pour toutes les colonnes du tri : il ne vaut que pour celle qu'il suit."
  - affirmation: "`ORDER BY prix DESC LIMIT 3` donne les trois produits les plus chers."
    reponse: vrai
    explication: "Le tri passe avant la coupe."
    phrase: "`ORDER BY ... DESC LIMIT n` donne les `n` plus grands."
---

## Définition

**`DESC`** demande un tri **décroissant** : du plus grand au plus petit, de Z à A, du plus récent au plus ancien.

## Analogie

Un podium lu du haut : la première place d'abord.

## En pratique

```sql
CREATE TABLE score (joueur TEXT, points INTEGER);
INSERT INTO score VALUES ('Ada', 120), ('Alan', 300), ('Grace', 210);
SELECT joueur FROM score ORDER BY points DESC LIMIT 2;   -- Alan, Grace
```

## Pièges courants

- Croire que `DESC` vaut pour toutes les colonnes du tri : il ne vaut que pour celle qu'il suit.
- Oublier les `NULL` : selon la base, ils arrivent en tête ou en queue.

## À retenir

- `DESC` trie du plus grand au plus petit.
- `ORDER BY ... DESC LIMIT n` donne les `n` plus grands.
