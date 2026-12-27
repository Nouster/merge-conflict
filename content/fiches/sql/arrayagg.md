---
mot: ARRAYAGG
titre: ARRAYAGG
niveau: 3
voir_aussi: ["AGGREGATE", "GROUP", "COUNT"]
docs:
  - titre: "Documentation PostgreSQL – Fonctions d'agrégation"
    url: https://www.postgresql.org/docs/current/functions-aggregate.html
defis:
  - affirmation: "`ARRAY_AGG` renvoie toujours les valeurs triées par ordre alphabétique."
    reponse: faux
    explication: "Sans `ORDER BY` dans la fonction, l'ordre n'est pas garanti."
    phrase: "Sans `ORDER BY`, l'ordre n'est pas garanti."
  - affirmation: "`ARRAY_AGG` rassemble les valeurs d'un groupe dans un seul tableau."
    reponse: vrai
    explication: "C'est l'inverse d'un `UNNEST` : plusieurs lignes deviennent une valeur."
    phrase: "Elle rassemble les valeurs d'un groupe dans un tableau."
---

## Définition

Fonction d'agrégation qui **rassemble les valeurs d'un groupe dans un tableau**. Elle s'utilise comme `COUNT` ou `SUM`, avec un `GROUP BY`. Dans PostgreSQL et BigQuery elle s'écrit `ARRAY_AGG` (avec `_`).

## Analogie

Un classeur où l'on recopie, pour chaque ville, la liste de ses clients sur une seule ligne.

## En pratique

```text
SELECT ville, ARRAY_AGG(nom ORDER BY nom) AS clients  -- PostgreSQL, BigQuery
FROM client
GROUP BY ville;
-- Lyon  | {Ada,Grace}
-- Paris | {Alan}
```

## Pièges courants

- Oublier `ORDER BY` dans la fonction : sans lui, l'ordre des valeurs n'est pas garanti.
- Oublier le `GROUP BY` : sans lui, la fonction agrège toute la table en une seule ligne.

## À retenir

- Sans `ORDER BY`, l'ordre n'est pas garanti.
- Elle rassemble les valeurs d'un groupe dans un tableau.
- Elle rassemble plusieurs lignes en une seule valeur tableau.
- `ARRAY_AGG(x ORDER BY y)` pour trier les valeurs.
