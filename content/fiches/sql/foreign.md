---
mot: FOREIGN
titre: FOREIGN
niveau: 1
voir_aussi: [CONTRAINTE, PRIMAIRE, JOINTURE]
docs:
  - titre: Documentation PostgreSQL – contraintes
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "Dans SQLite, une clé étrangère est vérifiée sans rien activer."
    reponse: faux
    explication: "SQLite ne vérifie les clés étrangères qu'après PRAGMA foreign_keys = ON."
    phrase: "Dans SQLite, il faut activer PRAGMA foreign_keys pour appliquer les clés étrangères."
  - affirmation: "Dans PostgreSQL, une clé étrangère garantit qu'une commande pointe vers un client existant."
    reponse: vrai
    explication: "La base refuse une valeur qui ne correspond à aucune ligne de la table liée."
    phrase: "Une clé étrangère refuse une commande sans client existant."
---

## Définition

Une **clé étrangère** (`FOREIGN KEY`) relie une colonne d'une table à la clé primaire d'une autre table. Elle garantit que la référence pointe vers une ligne qui existe.

## Analogie

Un numéro de client écrit sur une commande : le magasin refuse un numéro qui n'existe pas dans son fichier clients.

## En pratique

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
CREATE TABLE commande (
  id INTEGER PRIMARY KEY,
  client_id INTEGER REFERENCES client(id),
  total REAL
);
INSERT INTO client (id, nom) VALUES (1, 'Ada');
INSERT INTO commande (client_id, total) VALUES (1, 30.0);
SELECT nom, total FROM commande JOIN client ON client.id = commande.client_id;
```

## Pièges courants

- Croire que SQLite applique toujours la clé étrangère : il faut activer `PRAGMA foreign_keys`.
- Oublier qu'une clé étrangère ne lie pas une colonne à n'importe quelle table, seulement à la clé cible.

## À retenir

- Dans SQLite, il faut activer PRAGMA foreign_keys pour appliquer les clés étrangères.
- Une clé étrangère refuse une commande sans client existant.
- Elle relie une colonne à la clé primaire d'une autre table.
