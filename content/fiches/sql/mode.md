---
mot: MODE
titre: Mode
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Mode
  url: https://www.postgresql.org/docs/current/functions-aggregate.html
defis:
- affirmation: Le mode est la valeur qui apparaît le plus souvent.
  reponse: vrai
  explication: Il compte les occurrences.
  phrase: Il compte les occurrences.
- affirmation: Le mode est la valeur située au milieu des données triées.
  reponse: faux
  explication: La médiane est la valeur du milieu.
  phrase: 'Le confondre avec la médiane : la médiane est la valeur du milieu.'
---

## Définition

Valeur **la plus fréquente d'un ensemble**. Elle résume bien des données non numériques, où une moyenne n'a pas de sens.

## Analogie

La pointure la plus vendue d'un magasin.

## En pratique

```text
-- PostgreSQL
SELECT mode() WITHIN GROUP (ORDER BY ville)  -- valeur la plus fréquente
FROM client;
```

## Pièges courants

- Le confondre avec la médiane : la médiane est la valeur du milieu.
- Croire qu'il est unique : plusieurs valeurs peuvent être à égalité.

## À retenir

- Il compte les occurrences.
- Il s'applique aussi à du texte.
