---
mot: FLOOR
titre: FLOOR
niveau: 2
voir_aussi: [CEIL, TRUNC]
docs:
  - titre: Documentation PostgreSQL – fonctions mathématiques
    url: https://www.postgresql.org/docs/current/functions-math.html
defis:
  - affirmation: "« `FLOOR(-3.2)` vaut `-3`. »"
    reponse: faux
    explication: "FLOOR va vers l'entier inférieur, donc -4."
    phrase: "`FLOOR(-3.2)` vaut `-4`, car FLOOR va vers l'entier inférieur."
  - affirmation: "« `FLOOR(3.7)` vaut `3`. »"
    reponse: vrai
    explication: "Le plus grand entier inférieur à 3,7 est 3."
    phrase: "`FLOOR(3.7)` vaut `3`."
---

## Définition

**`FLOOR(x)`** renvoie le plus grand entier **inférieur ou égal** à `x`. Il arrondit donc toujours vers le bas, même pour les nombres négatifs.

## Analogie

Un escalier : on descend à la marche juste en dessous, même quand on est déjà en sous-sol.

## En pratique

```text
-- PostgreSQL, MySQL, SQL Server
SELECT FLOOR(3.7), FLOOR(-3.2);  -- 3 et -4
```

## Pièges courants

- `FLOOR(-3.2)` vaut `-4`, car FLOOR va vers l'entier inférieur.
- SQLite ne fournit `FLOOR` que si ses fonctions mathématiques sont compilées : sinon, la requête échoue.

## À retenir

- `FLOOR(x)` renvoie le plus grand entier inférieur ou égal à `x`.
- `FLOOR(3.7)` vaut `3`.
- Pour arrondir vers zéro, c'est `TRUNC` ; vers le haut, `CEIL`.
