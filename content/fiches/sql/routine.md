---
mot: ROUTINE
titre: ROUTINE (fonction ou procédure stockée)
niveau: 3
voir_aussi: [PROCEDURE, PLPGSQL, DEFINER]
docs:
  - titre: Documentation PostgreSQL – information_schema.routines
    url: https://www.postgresql.org/docs/current/infoschema-routines.html
defis:
  - affirmation: "Une procédure s'appelle avec SELECT, comme une fonction."
    reponse: faux
    explication: "Une procédure s'appelle avec CALL ; une fonction s'utilise dans un SELECT."
    phrase: "Une fonction s'appelle dans un `SELECT`, une procédure avec `CALL` : les deux ne se remplacent pas."
  - affirmation: "Une routine appelée dans un SELECT s'exécute pour chaque ligne."
    reponse: vrai
    explication: "Son coût se multiplie avec le nombre de lignes."
    phrase: "Une routine appelée dans un `SELECT` s'exécute pour chaque ligne : son coût se multiplie."
---

## Définition

Une **routine** est un programme stocké dans la base : une fonction, qui renvoie une valeur, ou une procédure, qui s'appelle avec `CALL`. La vue `information_schema.routines` les liste.

## Analogie

Une recette écrite dans le classeur de cuisine : on peut la refaire quand on veut, sans la réinventer.

## En pratique

```text
-- PostgreSQL : lister les routines du schéma public
SELECT routine_name, routine_type
FROM information_schema.routines
WHERE routine_schema = 'public';
```

## Pièges courants

- Une fonction s'appelle dans un `SELECT`, une procédure avec `CALL` : les deux ne se remplacent pas.
- Une routine appelée dans un `SELECT` s'exécute pour chaque ligne : son coût se multiplie.

## À retenir

- Fonction : renvoie une valeur ; procédure : s'appelle avec `CALL`.
- `information_schema.routines` permet de les lister (PostgreSQL, MySQL).
- Garder les routines petites et les tester.
