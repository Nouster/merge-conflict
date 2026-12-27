---
mot: LEAST
titre: LEAST
niveau: 2
voir_aussi: [GREATEST, MIN, COALESCE]
docs:
  - titre: Documentation PostgreSQL – Expressions conditionnelles
    url: https://www.postgresql.org/docs/current/functions-conditional.html
defis:
  - affirmation: "`LEAST` renvoie la plus petite valeur d'une colonne."
    reponse: faux
    explication: "C'est une comparaison entre valeurs d'une même ligne."
    phrase: "Renvoie la plus petite de plusieurs valeurs d'une même ligne."
  - affirmation: "Dans MySQL, `LEAST` renvoie `NULL` si une de ses valeurs est `NULL`."
    reponse: vrai
    explication: "PostgreSQL, lui, ignore les `NULL`."
    phrase: "Dans MySQL, un `NULL` rend le résultat `NULL`."
---

## Définition

**`LEAST`** renvoie la plus petite de plusieurs valeurs d'une même ligne. Pour le minimum d'une colonne sur plusieurs lignes, on utilise `MIN`.

## Analogie

C'est choisir le prix le plus bas parmi trois devis d'un même chantier. On compare les trois devis, pas ceux des autres chantiers.

## En pratique

```text
-- PostgreSQL et MySQL
SELECT LEAST(3, 8, 5);   -- 3
-- SQLite n'a pas LEAST : MIN(3, 8, 5) donne aussi 3
```

## Pièges courants

- Confondre avec `MIN` : `LEAST` compare une ligne, `MIN` regarde toutes les lignes.
- Supposer que les `NULL` se comportent partout pareil : cela dépend du moteur.

## À retenir

- `LEAST` = minimum de valeurs dans une même ligne.
- Le traitement des `NULL` varie selon le moteur.
- `GREATEST` est son contraire.
- Renvoie la plus petite de plusieurs valeurs d'une même ligne.
- Dans MySQL, un `NULL` rend le résultat `NULL`.
