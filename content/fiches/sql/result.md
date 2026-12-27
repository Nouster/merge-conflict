---
mot: RESULT
titre: RESULT
niveau: 1
voir_aussi: [OUTPUT, SELECT, FROM]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "Modifier une ligne du résultat modifie la table d'origine."
    reponse: faux
    explication: "Le résultat est une copie du moment ; il faut un UPDATE pour changer la table."
    phrase: "Le résultat est une copie, il ne modifie pas la table."
  - affirmation: "Un résultat peut ne contenir aucune ligne."
    reponse: vrai
    explication: "Si aucune ligne ne correspond au filtre, le résultat est vide."
    phrase: "Un résultat peut être vide."
---

## Définition

Le **résultat** est la table renvoyée par une requête `SELECT`. Il a des colonnes et des lignes, et il peut être vide. C'est une copie des données au moment de la requête.

## Analogie

C'est une photocopie d'une page : on peut la annoter sans toucher à l'original.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT, ville TEXT);
INSERT INTO client (id, nom, ville) VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris');

SELECT nom
FROM client
WHERE ville = 'Lyon';
```

## Pièges courants

- Croire qu'une modification du résultat change la table : il faut un `UPDATE`.
- Supposer que le résultat garde un ordre sans `ORDER BY`.

## À retenir

- Un `SELECT` produit un résultat.
- Le résultat est une copie, il ne modifie pas la table.
- Un résultat peut être vide.
