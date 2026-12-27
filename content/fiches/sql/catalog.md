---
mot: CATALOG
titre: CATALOG
niveau: 2
voir_aussi: [METADATA, DICTIONARY]
docs:
  - titre: Documentation PostgreSQL – Catalogues système
    url: https://www.postgresql.org/docs/current/catalogs.html
defis:
  - affirmation: "Une table système contient les données saisies par les utilisateurs."
    reponse: faux
    explication: "Elle décrit la structure de la base, pas ses données métier."
    phrase: "Elle décrit la structure de la base, pas ses données métier."
  - affirmation: "On peut lire les tables système avec un `SELECT`."
    reponse: vrai
    explication: "C'est une simple lecture."
    phrase: "On les lit avec un `SELECT`."
---

## Définition

Les **tables système** (ou catalogue) décrivent les objets de la base elle-même : tables, colonnes, index. Elles sont gérées par le moteur, et on les lit avec un `SELECT`.

## Analogie

C'est le plan des rayons d'une bibliothèque : il ne contient pas les livres, il indique ce qui existe et où le trouver. Il ne dit rien sur le contenu des livres.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER);

-- SQLite : la liste des tables est dans sqlite_master
SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name;
```

## Pièges courants

- Chercher les données métier dans le catalogue : il ne décrit que la structure.
- Supposer que le nom de la table système est le même partout : PostgreSQL utilise `pg_catalog` et `information_schema`, SQLite `sqlite_master`.

## À retenir

- Le catalogue décrit la base, il ne contient pas les données.
- On le lit avec un `SELECT`, sans le modifier à la main.
- Elle décrit la structure de la base, pas ses données métier.
- On les lit avec un `SELECT`.
