---
mot: STRINGAGG
titre: STRINGAGG
niveau: 2
voir_aussi: [CONCAT, AGGREGATE]
docs:
  - titre: Documentation PostgreSQL – fonctions d'agrégat
    url: https://www.postgresql.org/docs/current/functions-aggregate.html
defis:
  - affirmation: "STRING_AGG fonctionne à l'identique dans SQLite et PostgreSQL."
    reponse: faux
    explication: "SQLite n'a pas STRING_AGG ; il faut GROUP_CONCAT."
    phrase: "Croire que `STRING_AGG` existe dans SQLite : il faut `GROUP_CONCAT`."
  - affirmation: "`STRING_AGG(colonne, séparateur)` colle les textes d'un groupe."
    reponse: vrai
    explication: "Le séparateur est donné en second argument, entre guillemets simples."
    phrase: "`STRING_AGG(colonne, séparateur)` colle les textes d'un groupe."
---

## Définition

**`STRING_AGG`** (PostgreSQL) colle les textes d'un groupe en une seule chaîne, avec le séparateur de son choix. SQLite et MySQL utilisent `GROUP_CONCAT` pour le même calcul.

## Analogie

Coller les noms d'une liste de présence sur une seule ligne, séparés par des virgules.

## En pratique

```text
-- PostgreSQL
SELECT ville, STRING_AGG(nom, ', ' ORDER BY nom)
FROM client
GROUP BY ville;
```

## Pièges courants

- Croire que `STRING_AGG` existe dans SQLite : il faut `GROUP_CONCAT`.
- Oublier que l'ordre des textes n'est pas garanti sans `ORDER BY` dans l'agrégat.

## À retenir

- `STRING_AGG(colonne, séparateur)` colle les textes d'un groupe.
- Le `ORDER BY` placé dans l'agrégat fixe l'ordre des morceaux.
- Le nom de la fonction change selon le moteur.
