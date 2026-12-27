---
mot: STAR
titre: STAR
niveau: 2
voir_aussi: [SELECT, ALIAS, COLUMN]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "`*` est le choix recommandé dans le code d'une application."
    reponse: faux
    explication: "Nommer les colonnes évite de charger des données inutiles et protège contre les changements de table."
    phrase: "Compter sur l'ordre des colonnes : ajouter une colonne décale le résultat attendu par le code."
  - affirmation: "`*` sert bien à explorer une table."
    reponse: vrai
    explication: "Il donne toutes les colonnes, ce qui aide à découvrir une table."
    phrase: "`*` = toutes les colonnes, à réserver à l'exploration."
---

## Définition

L'**étoile** `*` dans un `SELECT` désigne toutes les colonnes de la table, dans leur ordre de définition. Elle est pratique pour explorer une table, mais le résultat change dès que la table change.

## Analogie

Commander « le menu » au lieu de choisir chaque plat : on reçoit tout, y compris ce qu'on ne voulait pas.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT, ville TEXT);
INSERT INTO client VALUES (1, 'Ada', 'Lyon'), (2, 'Alan', 'Paris');

SELECT * FROM client;    -- toutes les colonnes
SELECT nom FROM client;  -- seulement ce qui sert
```

## Pièges courants

- Compter sur l'ordre des colonnes : ajouter une colonne décale le résultat attendu par le code.
- Utiliser `*` dans une jointure : les colonnes homonymes apparaissent deux fois.

## À retenir

- `*` = toutes les colonnes, à réserver à l'exploration.
- En code, nommer les colonnes.
