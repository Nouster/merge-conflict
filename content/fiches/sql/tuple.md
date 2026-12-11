---
mot: TUPLE
titre: Tuple
niveau: 2
voir_aussi: [RELATION, RELATIONNEL, LIGNE]
docs:
  - titre: Wikipédia – Modèle relationnel
    url: https://fr.wikipedia.org/wiki/Mod%C3%A8le_relationnel
defis:
  - affirmation: "En théorie relationnelle, un tuple est une colonne."
    reponse: faux
    explication: "C'est une ligne : une valeur par attribut."
    phrase: "Un tuple est une ligne."
  - affirmation: "Dans une relation au sens strict, deux tuples identiques ne peuvent pas coexister."
    reponse: vrai
    explication: "Une relation est un ensemble."
    phrase: "Une relation est un ensemble de tuples, sans doublon."
---

## Définition

Un **tuple** (ou n-uplet) est le nom savant d'une **ligne** : une suite de valeurs, une par colonne. Dans la théorie de Codd, une relation est un **ensemble** de tuples.

## Analogie

Une fiche d'inscription remplie : une réponse dans chaque case.

## En pratique

```sql
CREATE TABLE point (x INTEGER, y INTEGER);
INSERT INTO point VALUES (1, 2);            -- le tuple (1, 2)
SELECT * FROM point WHERE (x, y) = (1, 2);  -- SQLite compare des tuples
```

## Pièges courants

- Croire qu'une table SQL interdit les lignes identiques : sans clé, elle les accepte.
- Confondre tuple et colonne.

## À retenir

- Un tuple est une ligne.
- Une relation est un ensemble de tuples, sans doublon.
