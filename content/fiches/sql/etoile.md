---
mot: ETOILE
titre: Étoile (SELECT *)
niveau: 1
voir_aussi: [SELECT, COLONNE]
docs:
  - titre: Documentation SQLite – SELECT
    url: https://www.sqlite.org/lang_select.html
defis:
  - affirmation: "`SELECT *` est conseillé dans le code d'une application."
    reponse: faux
    explication: "On liste plutôt les colonnes : le code ne dépend pas de l'ordre ni des ajouts."
    phrase: "Laisser `SELECT *` dans le code : une colonne ajoutée change le résultat."
  - affirmation: "`COUNT(*)` compte les lignes, même celles pleines de `NULL`."
    reponse: vrai
    explication: "L'étoile y veut dire « la ligne entière »."
    phrase: "`COUNT(*)` compte toutes les lignes."
---

## Définition

L'**étoile** `*` après `SELECT` veut dire « **toutes les colonnes** ». Pratique pour explorer une table, elle est à éviter dans le code d'une application.

## Analogie

Demander « tout le menu » au lieu de choisir ses plats : utile pour découvrir, lourd au quotidien.

## En pratique

```sql
CREATE TABLE client (id INTEGER, nom TEXT, ville TEXT);
INSERT INTO client VALUES (1, 'Ada', 'Lyon');
SELECT * FROM client;          -- toutes les colonnes
SELECT nom, ville FROM client; -- seulement celles dont on a besoin
```

## Pièges courants

- Laisser `SELECT *` dans le code : une colonne ajoutée change le résultat.
- Charger des colonnes énormes (images, textes longs) sans en avoir besoin.

## À retenir

- `*` veut dire toutes les colonnes.
- `COUNT(*)` compte toutes les lignes.
