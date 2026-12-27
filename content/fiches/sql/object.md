---
mot: OBJECT
titre: OBJECT
niveau: 1
voir_aussi: ["SCHEMA", "VUE", "INDEX"]
docs:
  - titre: "Documentation PostgreSQL – Objets de base"
    url: https://www.postgresql.org/docs/current/ddl.html
defis:
  - affirmation: "Un objet de base est un objet du programme Java qui lit la base."
    reponse: faux
    explication: "Un objet de base est créé dans la base elle-même."
    phrase: "Supprimer un objet avec `DROP` : c’est définitif sans sauvegarde."
  - affirmation: "Une table, une vue et un index sont des objets de la base."
    reponse: vrai
    explication: "Tous trois sont créés dans la base."
    phrase: "Table, vue, index : des objets de la base."
---

## Définition

Un **objet** de base est tout élément créé dans la base : table, vue, index, procédure. Chacun a un nom et une définition.

## Analogie

Les meubles d’un appartement : une table, une vue ou un index sont des meubles différents, rangés dans la même maison.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE VIEW clients_nommes AS
  SELECT nom FROM client WHERE nom IS NOT NULL;
CREATE INDEX idx_client_nom ON client(nom);

SELECT name, type FROM sqlite_master;
```

## Pièges courants

- Supprimer un objet avec `DROP` : c’est définitif sans sauvegarde.
- Croire qu’une vue stocke des données : elle est une requête enregistrée.

## À retenir

- Table, vue, index : des objets de la base.
- `sqlite_master` liste les objets.
- `DROP` supprime définitivement.
