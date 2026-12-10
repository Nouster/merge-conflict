---
mot: JOKER
titre: Joker
niveau: 1
voir_aussi: [LIKE, WHERE]
docs:
  - titre: Documentation SQLite – L'opérateur LIKE
    url: https://www.sqlite.org/lang_expr.html#like
defis:
  - affirmation: "`_` remplace n'importe quel nombre de caractères."
    reponse: faux
    explication: "`_` en remplace exactement un ; c'est `%` qui en remplace plusieurs."
    phrase: "Confondre les deux : `_` vaut un seul caractère, `%` plusieurs."
  - affirmation: "Pour chercher un vrai `%`, on utilise `ESCAPE`."
    reponse: vrai
    explication: "`LIKE '%50!%%' ESCAPE '!'` trouve « 50% »."
    phrase: "Pour chercher un vrai `%`, on utilise `ESCAPE`."
---

## Définition

Un **joker** est un caractère spécial d'un motif `LIKE` : **`%`** vaut zéro, un ou plusieurs caractères, **`_`** en vaut exactement un.

## Analogie

Le joker d'un jeu de cartes : il prend la valeur de n'importe quelle carte.

## En pratique

```sql
CREATE TABLE code (valeur TEXT);
INSERT INTO code VALUES ('A1'), ('A12'), ('B1'), ('remise 50%');
SELECT valeur FROM code WHERE valeur LIKE 'A_';                 -- A1
SELECT valeur FROM code WHERE valeur LIKE 'A%';                 -- A1, A12
SELECT valeur FROM code WHERE valeur LIKE '%!%' ESCAPE '!';     -- remise 50%
```

## Pièges courants

- Confondre les deux : `_` vaut un seul caractère, `%` plusieurs.
- Chercher un vrai `%` ou `_` sans `ESCAPE` : il est lu comme un joker.

## À retenir

- `%` vaut zéro, un ou plusieurs caractères ; `_` un seul.
- Pour chercher un vrai `%`, on utilise `ESCAPE`.
