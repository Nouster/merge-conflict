---
mot: NUMERIC
titre: NUMERIC
niveau: 1
voir_aussi: [DECIMAL, DECIMALS, INT]
docs:
  - titre: Documentation PostgreSQL – Types numériques
    url: https://www.postgresql.org/docs/current/datatype-numeric.html
defis:
  - affirmation: "Dans SQLite, `NUMERIC(8, 2)` refuse un prix à 3 décimales."
    reponse: faux
    explication: "SQLite accepte la valeur sans la contrôler : la précision n'est pas imposée."
    phrase: "Croire que SQLite applique `(8, 2)` : il ne l'impose pas, PostgreSQL et MySQL le font."
  - affirmation: "`NUMERIC` convient mieux que `REAL` pour stocker des montants."
    reponse: vrai
    explication: "C'est un nombre exact, là où REAL est un flottant approximatif."
    phrase: "Pour les montants, préférer `NUMERIC` à `REAL`."
---

## Définition

**`NUMERIC`** (ou `DECIMAL`) est un nombre à virgule exact, dont on fixe la **précision** (nombre total de chiffres) et l'**échelle** (chiffres après la virgule). Il convient aux montants.

## Analogie

C'est une règle graduée au millimètre : chaque mesure garde la précision voulue, sans approximation.

## En pratique

```sql
CREATE TABLE produit (id INTEGER PRIMARY KEY, prix NUMERIC(8, 2) NOT NULL);
INSERT INTO produit (id, prix) VALUES (1, 4.5), (2, 129.99);

SELECT ROUND(SUM(prix), 2) AS total
FROM produit;
```

## Pièges courants

- Croire que SQLite applique `(8, 2)` : il ne l'impose pas, PostgreSQL et MySQL le font.
- Calculer des montants en `REAL` : les erreurs d'arrondi du flottant s'accumulent.

## À retenir

- `NUMERIC(précision, échelle)` fixe le format d'un nombre exact.
- Pour les montants, préférer `NUMERIC` à `REAL`.
- Arrondir à l'affichage ou avec `ROUND`.
