---
mot: IMPLICIT
titre: IMPLICIT
niveau: 2
voir_aussi: [CAST, EXPLICIT]
docs:
  - titre: Documentation PostgreSQL – conversion de types
    url: https://www.postgresql.org/docs/current/typeconv.html
defis:
  - affirmation: "Une conversion implicite se fait toujours, partout, de la même façon."
    reponse: faux
    explication: "Chaque moteur a ses règles : SQLite convertit là où PostgreSQL refuse."
    phrase: "Croire que la conversion est la même partout : PostgreSQL refuse de mélanger une colonne texte et un nombre dans un calcul ; SQLite convertit."
  - affirmation: "Une conversion implicite se fait sans qu'on la demande."
    reponse: vrai
    explication: "La base transforme la valeur toute seule ; on peut la rendre explicite avec CAST."
    phrase: "Une conversion implicite se fait sans qu'on la demande : on la rend explicite avec `CAST`."
---

## Définition

**Une conversion implicite** est faite par la base sans qu'on la demande : elle transforme une valeur d'un type en un autre, par exemple un texte en nombre. Elle évite des erreurs, mais peut masquer une comparaison qui ne donne pas le résultat attendu.

## Analogie

Un serveur qui convertit tout seul les euros en dollars sur votre addition : pratique, mais on vérifie le total.

## En pratique

```sql
CREATE TABLE ligne (code TEXT, quantite INTEGER);
INSERT INTO ligne VALUES ('12', 3);

-- SQLite convertit '2' en nombre : 3 + 2 = 5
SELECT quantite + '2' AS total
FROM ligne;
```

## Pièges courants

- Croire que la conversion est la même partout : PostgreSQL refuse de mélanger une colonne texte et un nombre dans un calcul ; SQLite convertit.
- Comparer des valeurs de types différents sans le savoir : la conversion peut donner un résultat faux, sans erreur.

## À retenir

- Une conversion implicite se fait sans qu'on la demande : on la rend explicite avec `CAST`.
- Elle dépend du moteur.
- Un type cohérent dans chaque colonne évite les surprises.
