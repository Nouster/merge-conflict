---
mot: SEQUENCE
titre: SEQUENCE
niveau: 3
voir_aussi: ["SERIAL", "ROLLBACK", "UUID"]
docs:
  - titre: "Documentation PostgreSQL – CREATE SEQUENCE"
    url: https://www.postgresql.org/docs/current/sql-createsequence.html
defis:
  - affirmation: "Une séquence renumérote les lignes qui ont été annulées."
    reponse: faux
    explication: "Une séquence ne revient jamais en arrière."
    phrase: "Une transaction annulée consomme quand même son numéro."
  - affirmation: "`nextval` renvoie la valeur suivante d'une séquence PostgreSQL."
    reponse: vrai
    explication: "Chaque appel avance la séquence d'un cran."
    phrase: "Un numéro de séquence n'est pas forcément sans trou."
---

## Définition

Une **séquence** est un **compteur** qui fournit une suite de numéros uniques, par exemple pour des numéros de facture. Dans PostgreSQL, on la crée avec `CREATE SEQUENCE` et on lit la valeur suivante avec `nextval`.

## Analogie

Un distributeur de tickets numérotés : chaque ticket pris est perdu, même s'il n'a pas été utilisé.

## En pratique

```text
CREATE SEQUENCE facture_seq START 1;
SELECT nextval('facture_seq');   -- 1
SELECT nextval('facture_seq');   -- 2
```

## Pièges courants

- Croire qu'une annulation rend le numéro : une transaction annulée consomme quand même son numéro.
- Vouloir une suite sans aucun trou pour une obligation légale : les trous sont normaux, il faut une autre règle.

## À retenir

- Une transaction annulée consomme quand même son numéro.
- Un numéro de séquence n'est pas forcément sans trou.
- Une séquence donne des numéros uniques.
- Elle ne revient jamais en arrière.
