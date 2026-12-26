---
mot: DECIMAL
titre: DECIMAL
niveau: 1
voir_aussi: [FLOAT, NUMERIC, DECIMALS]
docs:
  - titre: Documentation MySQL – Types à virgule fixe
    url: https://dev.mysql.com/doc/refman/8.0/en/fixed-point-types.html
defis:
  - affirmation: "Pour stocker des montants d'argent, `FLOAT` est préférable à `DECIMAL`."
    reponse: faux
    explication: "FLOAT est approximatif et provoque des erreurs d'arrondi ; DECIMAL garde une précision exacte."
    phrase: "Utiliser `FLOAT` ou `REAL` pour l'argent : `0.1 + 0.2` ne donne pas exactement `0.3`."
  - affirmation: "Dans MySQL, `DECIMAL(6,2)` arrondit une valeur qui a plus de deux décimales."
    reponse: vrai
    explication: "MySQL applique la précision déclarée ; SQLite, lui, ne la contrôle pas."
    phrase: "La précision est contrôlée par MySQL et PostgreSQL, pas par SQLite."
---

## Définition

**`DECIMAL(p, s)`** est un type **à virgule exacte** : `p` chiffres au total, dont `s` après la virgule. Il sert aux montants, où un centime faux n'est pas acceptable.

## Analogie

Une caisse qui compte en centimes : chaque opération est exacte. Un FLOAT ressemble à une règle en élastique : presque juste, mais jamais tout à fait.

## En pratique

```sql
CREATE TABLE article (nom TEXT, prix DECIMAL(6,2));
INSERT INTO article (nom, prix) VALUES ('Café', 1.10), ('Thé', 2.20);

SELECT nom, prix FROM article ORDER BY prix;
```

## Pièges courants

- Utiliser `FLOAT` ou `REAL` pour l'argent : `0.1 + 0.2` ne donne pas exactement `0.3`.
- Croire que SQLite applique la précision : il stocke `12345.678` dans un `DECIMAL(6,2)` sans broncher, alors que MySQL refuse ou arrondit.

## À retenir

- `DECIMAL` pour les montants.
- `FLOAT` pour les mesures approximatives.
- La précision est contrôlée par MySQL et PostgreSQL, pas par SQLite.
