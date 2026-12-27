---
mot: DICTIONARY
titre: DICTIONARY
niveau: 1
voir_aussi: [TABLE, SCHEMA, TYPE]
docs:
  - titre: Documentation SQLite – Table sqlite_schema
    url: https://www.sqlite.org/schematab.html
defis:
  - affirmation: "Le dictionnaire contient les lignes de chaque table."
    reponse: faux
    explication: "Il décrit la structure : tables, colonnes, types. Les lignes restent dans les tables."
    phrase: "Le dictionnaire décrit la base elle-même."
  - affirmation: "Le dictionnaire liste les tables et leurs colonnes."
    reponse: vrai
    explication: "C'est son rôle : il décrit la base elle-même."
    phrase: "Dans SQLite, il s'interroge via `sqlite_master`."
---

## Définition

Le **dictionnaire de données** est le catalogue interne qui décrit la base : ses tables, leurs colonnes, leurs types et leurs contraintes. Il se met à jour automatiquement quand on crée ou modifie une table.

## Analogie

C'est la table des matières d'un classeur : elle indique ce qu'il y a dedans, sans reproduire le contenu des pages.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);

SELECT type, name
FROM sqlite_master
WHERE type = 'table';
```

## Pièges courants

- Modifier le dictionnaire à la main : on passe par `CREATE` ou `ALTER`.
- Confondre le dictionnaire, qui décrit la structure, avec les données.

## À retenir

- Le dictionnaire décrit la base elle-même.
- Dans SQLite, il s'interroge via `sqlite_master`.
- PostgreSQL expose la même information dans `information_schema`.
