---
mot: OPERAND
titre: OPERAND (opérande)
niveau: 3
voir_aussi: [CORRELATED, ERROR, COLUMN]
docs:
  - titre: Documentation MySQL – Sous-requêtes
    url: https://dev.mysql.com/doc/refman/8.0/en/subqueries.html
defis:
  - affirmation: "Une sous-requête qui renvoie plusieurs lignes se compare sans problème avec `=`."
    reponse: faux
    explication: "Une valeur unique est attendue : il faut IN pour plusieurs valeurs."
    phrase: "Une sous-requête qui renvoie plusieurs lignes ne se compare pas avec `=` : utiliser `IN`."
  - affirmation: "LIMIT 1 sans ORDER BY choisit une ligne au hasard."
    reponse: vrai
    explication: "Sans tri, aucun ordre n'est garanti : le résultat peut changer d'une exécution à l'autre."
    phrase: "Ajouter `LIMIT 1` sans `ORDER BY` choisit une ligne au hasard."
---

## Définition

Un **opérande** est une valeur qu'un opérateur combine, comme les deux côtés de `=`. Quand une sous-requête renvoie plusieurs colonnes là où une seule est attendue, le SGBD refuse : l'opérande n'a pas la bonne forme.

## Analogie

Une prise qui n'accepte qu'une broche, branchée sur une fiche à deux broches : ça ne rentre pas.

## En pratique

```text
-- MySQL : la sous-requête doit renvoyer une seule colonne
SELECT nom FROM client
WHERE id = (SELECT id, ville FROM adresse WHERE client_id = 1);
-- ERROR 1241 (21000): Operand should contain 1 column(s)
```

## Pièges courants

- Une sous-requête qui renvoie plusieurs lignes ne se compare pas avec `=` : utiliser `IN`.
- Ajouter `LIMIT 1` sans `ORDER BY` choisit une ligne au hasard.

## À retenir

- Une valeur scalaire, c'est une colonne et une ligne.
- `IN` pour plusieurs valeurs ; `ORDER BY … LIMIT 1` pour choisir une ligne précise.
- Le code d'erreur 1241 est propre à MySQL.
