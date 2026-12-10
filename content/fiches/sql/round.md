---
mot: ROUND
titre: ROUND
niveau: 1
voir_aussi: [AVG, ENTIER]
docs:
  - titre: Documentation SQLite – Fonctions de base
    url: https://www.sqlite.org/lang_corefunc.html#round
defis:
  - affirmation: "`ROUND(2.567)` vaut 2,57."
    reponse: faux
    explication: "Sans second argument, elle arrondit à l'entier : 3."
    phrase: "Sans second argument, elle arrondit à l'entier."
  - affirmation: "`ROUND(x, 2)` garde deux décimales."
    reponse: vrai
    explication: "Pratique pour des montants en euros."
    phrase: "`ROUND(x, 2)` garde deux décimales."
---

## Définition

**`ROUND(x, n)`** arrondit un nombre à `n` décimales. Sans `n`, elle arrondit à l'entier le plus proche.

## Analogie

Rendre la monnaie : on ne rend pas un millième d'euro, on arrondit au centime.

## En pratique

```sql
SELECT ROUND(2.567, 2);   -- 2.57
SELECT ROUND(2.567);      -- 3.0
SELECT ROUND(10 / 3.0, 1);  -- 3.3
```

## Pièges courants

- Arrondir chaque ligne avant de faire un total : les petites erreurs s'additionnent.
- Croire que l'arrondi change la valeur rangée : il ne change que le résultat affiché.

## À retenir

- `ROUND(x, 2)` garde deux décimales.
- Sans second argument, elle arrondit à l'entier.
