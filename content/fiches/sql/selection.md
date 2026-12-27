---
mot: SELECTION
titre: SELECTION
niveau: 2
voir_aussi: [WHERE, PREDICATE, FILTER]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "« La sélection σ choisit les colonnes d'une table. »"
    reponse: faux
    explication: "Choisir les colonnes, c'est la projection ; la sélection choisit les lignes."
    phrase: "La sélection choisit des lignes ; la projection choisit des colonnes."
  - affirmation: "« Le `WHERE` d'une requête correspond à une sélection. »"
    reponse: vrai
    explication: "Il ne garde que les lignes qui répondent à la condition."
    phrase: "Le `WHERE` d'une requête correspond à une sélection."
---

## Définition

En algèbre relationnelle, la **sélection** (notée σ) garde les **lignes** qui répondent à une condition. Le `WHERE` d'une requête correspond à une sélection.

## Analogie

Un tamis : on garde les grains qui passent la condition, on rejette le reste.

## En pratique

```sql
CREATE TABLE client (nom TEXT, ville TEXT);
INSERT INTO client VALUES ('Ana', 'Lyon'), ('Ben', 'Paris'), ('Chloé', 'Lyon');
SELECT * FROM client WHERE ville = 'Lyon';  -- Ana et Chloé
```

## Pièges courants

- Confondre sélection (lignes, `WHERE`) et projection (colonnes, liste du `SELECT`).
- Une sélection ne change pas les colonnes : `SELECT *` garde toutes les colonnes de la table.

## À retenir

- La sélection choisit des lignes ; la projection choisit des colonnes.
- Le `WHERE` d'une requête correspond à une sélection.
- σ se lit « sélection de » : σ ville='Lyon' (client).
