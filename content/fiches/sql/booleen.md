---
mot: BOOLEEN
titre: Booléen
niveau: 1
voir_aussi: [TYPE, ENTIER, PREDICAT]
docs:
  - titre: Documentation SQLite – Types de données (booléens)
    url: https://www.sqlite.org/datatype3.html#boolean_datatype
defis:
  - affirmation: "SQLite a un vrai type booléen à part."
    reponse: faux
    explication: "Il range vrai et faux comme les entiers 1 et 0."
    phrase: "SQLite range vrai et faux comme 1 et 0."
  - affirmation: "`WHERE actif` garde les lignes où `actif` vaut 1."
    reponse: vrai
    explication: "Toute valeur non nulle compte comme vraie."
    phrase: "`WHERE actif` garde les lignes où `actif` vaut 1."
---

## Définition

Un **booléen** ne vaut que **vrai** ou **faux**. SQLite le range en entier : **1** pour vrai, **0** pour faux. PostgreSQL a un vrai type `BOOLEAN`.

## Analogie

Un interrupteur : allumé ou éteint, rien entre les deux.

## En pratique

```sql
CREATE TABLE client (nom TEXT, actif INTEGER CHECK (actif IN (0, 1)));
INSERT INTO client VALUES ('Ada', 1), ('Alan', 0);
SELECT nom FROM client WHERE actif;   -- Ada
SELECT TRUE, FALSE;                   -- 1 et 0
```

## Pièges courants

- Laisser passer n'importe quel entier : sans `CHECK`, `2` ou `-1` sont acceptés.
- Oublier le cas `NULL` : la valeur n'est alors ni vraie ni fausse.

## À retenir

- SQLite range vrai et faux comme 1 et 0.
- `WHERE actif` garde les lignes où `actif` vaut 1.
