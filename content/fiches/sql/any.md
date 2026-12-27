---
mot: ANY
titre: ANY
niveau: 2
voir_aussi: [ALL, EXISTS, COMPARISON]
docs:
  - titre: Documentation PostgreSQL – comparaisons avec ANY
    url: https://www.postgresql.org/docs/current/functions-comparisons.html
defis:
  - affirmation: "« SQLite accepte `= ANY (...)` comme PostgreSQL. »"
    reponse: faux
    explication: "SQLite n'a pas l'opérateur ANY : on écrit IN."
    phrase: "SQLite n'a pas l'opérateur `ANY` : on écrit `IN`."
  - affirmation: "« `x = ANY (liste)` est vrai si `x` égale au moins une valeur de la liste. »"
    reponse: vrai
    explication: "C'est la définition de ANY avec le signe d'égalité."
    phrase: "`x = ANY (liste)` est vrai si `x` égale au moins une valeur de la liste."
---

## Définition

**`ANY`** compare une valeur à une liste ou à une sous-requête : la comparaison est vraie si elle réussit avec **au moins une** valeur. Il se place après un opérateur de comparaison, comme `=` ou `>`.

## Analogie

Un vigile qui cherche un nom dans une liste d'invités : il suffit qu'une seule ligne corresponde pour ouvrir la porte.

## En pratique

```text
-- PostgreSQL
SELECT 3 = ANY (ARRAY[1, 2, 3]);   -- vrai
SELECT 5 > ANY (ARRAY[1, 2, 3]);   -- vrai, 5 est plus grand que 1
```

## Pièges courants

- SQLite n'a pas l'opérateur `ANY` : on écrit `IN`.
- Confondre `ANY` et `ALL` : `ALL` exige que toutes les valeurs réussissent.

## À retenir

- `x = ANY (liste)` est vrai si `x` égale au moins une valeur de la liste.
- `ANY` s'écrit après un opérateur de comparaison ; `ALL` exige toutes les valeurs.
- PostgreSQL et MySQL acceptent la forme `ANY` avec une sous-requête.
