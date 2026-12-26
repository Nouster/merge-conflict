---
mot: DATABASE
titre: DATABASE
niveau: 1
voir_aussi: ["DBMS", "SCHEMA", "TABLE"]
docs:
  - titre: "Documentation PostgreSQL – CREATE DATABASE"
    url: https://www.postgresql.org/docs/current/sql-createdatabase.html
defis:
  - affirmation: "Une base est un simple fichier texte sans structure."
    reponse: faux
    explication: "Une base est un ensemble organisé de données, géré par un SGBD."
    phrase: "Confondre la base avec le serveur ou le SGBD : le serveur héberge, la base contient."
  - affirmation: "Un même serveur peut héberger plusieurs bases."
    reponse: vrai
    explication: "PostgreSQL et MySQL gèrent plusieurs bases sur un serveur."
    phrase: "Une base = un ensemble organisé de données."
---

## Définition

Une **base de données** est un ensemble organisé de tables et d’objets, rangés et interrogés par un SGBD. Sur un serveur comme PostgreSQL, on crée plusieurs bases, chacune avec ses tables.

## Analogie

Une bibliothèque : le bâtiment contient les rayons, les étagères et les fiches. Le bibliothécaire est le SGBD.

## En pratique

```text
-- PostgreSQL : créer une base puis s’y connecter
CREATE DATABASE boutique;
\c boutique
```

## Pièges courants

- Confondre la base avec le serveur ou le SGBD : le serveur héberge, la base contient.
- `DROP DATABASE` supprime tout sans retour arrière : sauvegarder avant.

## À retenir

- Une base = un ensemble organisé de données.
- Un SGBD gère une ou plusieurs bases.
- Sauvegarder avant toute suppression.
