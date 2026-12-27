---
mot: OPERATOR
titre: OPERATOR
niveau: 2
voir_aussi: [COMPARISON, CONDITION]
docs:
  - titre: Documentation SQLite – expressions
    url: https://www.sqlite.org/lang_expr.html
defis:
  - affirmation: "« En MySQL par défaut, `'a' || 'b'` donne `ab`. »"
    reponse: faux
    explication: "Par défaut, MySQL lit || comme un OU logique ; la concaténation se fait avec CONCAT."
    phrase: "En MySQL, `||` est un OU logique par défaut : pour concaténer, on utilise `CONCAT`."
  - affirmation: "« Avec deux entiers, `7 / 2` donne `3` dans SQLite. »"
    reponse: vrai
    explication: "La division de deux entiers reste entière."
    phrase: "Avec deux entiers, `7 / 2` donne `3` : la division reste entière."
---

## Définition

Un **opérateur** est un symbole ou un mot qui agit sur des valeurs : `+`, `=`, `||`, `LIKE`. Il produit un résultat à partir d'une ou de deux valeurs, appelées opérandes.

## Analogie

Le signe `+` d'une calculatrice : il relie deux nombres pour en produire un troisième.

## En pratique

```sql
SELECT 7 / 2 AS quotient, 7 % 2 AS reste, 'a' || 'b' AS texte;  -- 3, 1 et ab
```

## Pièges courants

- En MySQL, `||` est un OU logique par défaut : pour concaténer, on utilise `CONCAT`.
- Deux entiers donnent une division entière : `7 / 2` vaut `3`, pas `3,5`.

## À retenir

- Avec deux entiers, `7 / 2` donne `3` : la division reste entière.
- `%` donne le reste de la division.
- Un opérateur peut changer de sens selon le SGBD : vérifier `||` avant de l'utiliser.
