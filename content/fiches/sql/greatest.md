---
mot: GREATEST
titre: GREATEST
niveau: 2
voir_aussi: [LEAST, MAX, COALESCE]
docs:
  - titre: Documentation PostgreSQL – Expressions conditionnelles
    url: https://www.postgresql.org/docs/current/functions-conditional.html
defis:
  - affirmation: "`GREATEST` renvoie la plus grande valeur de toute une colonne."
    reponse: faux
    explication: "Il compare des valeurs d'une même ligne, pas celles d'une colonne."
    phrase: "Renvoie la plus grande de plusieurs valeurs d'une même ligne."
  - affirmation: "Avec PostgreSQL, `GREATEST` ignore les `NULL`."
    reponse: vrai
    explication: "MySQL, lui, renvoie `NULL` dès qu'une valeur l'est."
    phrase: "Avec PostgreSQL, `GREATEST` ignore les `NULL`."
---

## Définition

**`GREATEST`** renvoie la plus grande de plusieurs valeurs d'une même ligne. Pour comparer des valeurs de plusieurs lignes, on utilise plutôt `MAX`.

## Analogie

C'est comparer trois notes d'un même élève pour garder la meilleure. On ne compare pas les notes de toute la classe.

## En pratique

```text
-- PostgreSQL et MySQL
SELECT GREATEST(3, 8, 5);   -- 8
-- SQLite n'a pas GREATEST : MAX(3, 8, 5) donne aussi 8
```

## Pièges courants

- Confondre avec `MAX` : `GREATEST` regarde une ligne, `MAX` regarde plusieurs lignes.
- Supposer le même comportement avec `NULL` partout : PostgreSQL ignore les `NULL`, MySQL renvoie `NULL`.

## À retenir

- `GREATEST` = maximum de valeurs dans une même ligne.
- Le traitement des `NULL` varie selon le moteur.
- `LEAST` est son contraire.
- Renvoie la plus grande de plusieurs valeurs d'une même ligne.
- Avec PostgreSQL, `GREATEST` ignore les `NULL`.
