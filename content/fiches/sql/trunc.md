---
mot: TRUNC
titre: TRUNC
niveau: 2
voir_aussi: [FLOOR, CAST]
docs:
  - titre: Documentation PostgreSQL – fonctions mathématiques
    url: https://www.postgresql.org/docs/current/functions-math.html
defis:
  - affirmation: "« `TRUNC(-3.7)` vaut `-4`. »"
    reponse: faux
    explication: "TRUNC coupe vers zéro, donc -3."
    phrase: "`TRUNC(-3.7)` vaut `-3` : TRUNC coupe vers zéro, sans arrondir."
  - affirmation: "« `TRUNC(3.789, 2)` vaut `3.78`. »"
    reponse: vrai
    explication: "Les décimales au-delà de la deuxième sont coupées."
    phrase: "`TRUNC(3.789, 2)` vaut `3.78`."
---

## Définition

**`TRUNC(x)`** coupe `x` : il garde la partie entière, sans arrondir. Avec un second argument, il garde ce nombre de décimales.

## Analogie

Couper une tranche de pain à la règle : on jette le surplus, on n'arrondit pas.

## En pratique

```text
-- PostgreSQL
SELECT TRUNC(3.789, 2), ROUND(3.789, 2);  -- 3.78 et 3.79
```

## Pièges courants

- `TRUNC(-3.7)` vaut `-3` : TRUNC coupe vers zéro, sans arrondir.
- Dans Oracle, `TRUNC` sert aussi aux dates ; PostgreSQL utilise `date_trunc`.

## À retenir

- `TRUNC(3.789, 2)` vaut `3.78`.
- `TRUNC` coupe vers zéro, `FLOOR` vers le bas : elles diffèrent pour les nombres négatifs.
- `ROUND` arrondit au plus proche.
