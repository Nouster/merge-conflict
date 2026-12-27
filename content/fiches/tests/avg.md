---
mot: AVG
titre: Fonction AVG
niveau: 2
voir_aussi: [COUNT, MAX, "NULL", DATABASE]
docs:
  - titre: PostgreSQL – Aggregate functions
    url: https://www.postgresql.org/docs/current/functions-aggregate.html
defis:
  - affirmation: "La moyenne SQL ignore les `NULL`."
    reponse: vrai
    explication: "`AVG` ne prend que les valeurs renseignées."
    phrase: "`AVG` ignore les `NULL`."
  - affirmation: "Un `NULL` compte comme zéro dans la moyenne."
    reponse: faux
    explication: "Il est écarté de la somme et du diviseur."
    phrase: "Croire qu'un `NULL` compte comme zéro dans la moyenne."
---

## Définition

`AVG` est la fonction d'agrégation SQL qui **calcule la moyenne des valeurs non nulles** d'une colonne. Les lignes à `NULL` ne comptent ni dans la somme ni dans le diviseur.

## Analogie

La moyenne d'une classe sans les absents : ils ne valent pas zéro, ils ne sont pas comptés.

## En pratique

```text
SELECT AVG(duree_ms) FROM executions;

duree_ms : 10, 20, NULL
résultat : 15   -- et non 10
```

## Pièges courants

- Croire qu'un `NULL` compte comme zéro dans la moyenne.
- Oublier le cas sans aucune ligne : le résultat est `NULL`.

## À retenir

- `AVG` ignore les `NULL`.
- Tester le cas vide et le cas avec valeurs manquantes.
