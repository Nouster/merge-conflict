---
mot: STDDEV
titre: STDDEV
niveau: 2
voir_aussi: [AVG, AGGREGATE, COUNT]
docs:
  - titre: Documentation PostgreSQL – fonctions d'agrégation
    url: https://www.postgresql.org/docs/current/functions-aggregate.html
defis:
  - affirmation: "« `STDDEV` existe dans SQLite sans extension. »"
    reponse: faux
    explication: "SQLite n'a pas de fonction d'écart type intégrée."
    phrase: "SQLite n'a pas de `STDDEV` intégré : il faut calculer l'écart type avec une extension ou à la main."
  - affirmation: "« `STDDEV` mesure la dispersion autour de la moyenne. »"
    reponse: vrai
    explication: "C'est l'écart type, exprimé dans l'unité des valeurs."
    phrase: "`STDDEV` mesure la dispersion des valeurs autour de la moyenne."
---

## Définition

**`STDDEV`** renvoie l'**écart type** d'un ensemble de valeurs : il mesure la dispersion des valeurs autour de la moyenne. Un écart type faible signifie des valeurs proches de la moyenne.

## Analogie

Deux classes ont la même moyenne de 12 : dans l'une, tout le monde est vers 12 ; dans l'autre, les notes vont de 2 à 18. L'écart type distingue les deux.

## En pratique

```text
-- PostgreSQL
SELECT STDDEV(note) FROM examens;
```

## Pièges courants

- SQLite n'a pas de `STDDEV` intégré : il faut calculer l'écart type avec une extension ou à la main.
- Selon le SGBD, `STDDEV` ne désigne pas la même variante : PostgreSQL calcule l'écart type d'échantillon, MySQL celui de population.

## À retenir

- `STDDEV` mesure la dispersion des valeurs autour de la moyenne.
- L'écart type s'exprime dans la même unité que les valeurs.
- Pour choisir population ou échantillon, lire la doc du SGBD : `STDDEV_POP` et `STDDEV_SAMP` précisent.
