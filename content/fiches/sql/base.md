---
mot: BASE
titre: Base de données
niveau: 1
voir_aussi: [TABLE, SGBD, SQL]
docs:
  - titre: Documentation SQLite – À propos
    url: https://www.sqlite.org/about.html
defis:
  - affirmation: "Une base de données ne contient qu'une seule table."
    reponse: faux
    explication: "Elle en contient en général plusieurs, souvent reliées."
    phrase: "Une base contient en général plusieurs tables."
  - affirmation: "En SQLite, toute une base tient dans un seul fichier."
    reponse: vrai
    explication: "On peut la copier comme n'importe quel fichier."
    phrase: "En SQLite, toute une base tient dans un seul fichier."
---

## Définition

Une **base de données** est un ensemble organisé de **tables**, géré par un logiciel (le SGBD) qui les garde, les protège et répond aux requêtes.

## Analogie

Une bibliothèque : plusieurs rayons (les tables), un catalogue, et un bibliothécaire (le SGBD) qui retrouve les livres.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER);
SELECT name FROM sqlite_schema WHERE type = 'table';   -- client, commande
```

## Pièges courants

- Tout mettre dans une seule table géante : les données se répètent.
- Modifier le fichier SQLite pendant qu'un programme l'utilise : on risque de l'abîmer.

## À retenir

- Une base contient en général plusieurs tables.
- En SQLite, toute une base tient dans un seul fichier.
