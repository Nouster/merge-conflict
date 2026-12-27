---
mot: REFERENCES
titre: Clé étrangère (REFERENCES)
niveau: 3
voir_aussi: [CHILD, ORPHAN, CONSTRAINT]
docs:
  - titre: Documentation PostgreSQL – Contraintes
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "SQLite vérifie toujours les clés étrangères, même sans réglage particulier."
    reponse: faux
    explication: "SQLite n'applique les clés étrangères qu'avec PRAGMA foreign_keys = ON."
    phrase: "Croire que SQLite vérifie la clé étrangère sans le réglage PRAGMA foreign_keys = ON."
  - affirmation: "REFERENCES garantit que la valeur de la colonne existe dans la colonne référencée."
    reponse: vrai
    explication: "C'est la contrainte qui protège la cohérence entre les deux tables."
    phrase: "La clé étrangère protège la cohérence."
---

## Définition

**`REFERENCES`** déclare une **clé étrangère** : la colonne ne peut contenir que des valeurs présentes dans la colonne référencée d'une autre table. La contrainte protège la cohérence entre les deux tables.

## Analogie

Un numéro de client sur une commande : il doit exister dans le fichier client. Sinon, la commande n'a pas de propriétaire.

## En pratique

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
CREATE TABLE commande (
  id INTEGER PRIMARY KEY,
  cid INTEGER REFERENCES client(id)
);
INSERT INTO client VALUES (1, 'Ada');
INSERT INTO commande VALUES (10, 1);
```

## Pièges courants

- Croire que SQLite vérifie la clé étrangère sans le réglage PRAGMA foreign_keys = ON.
- Référencer une colonne qui n'est ni clé primaire ni unique : PostgreSQL refuse.

## À retenir

- La clé étrangère protège la cohérence.
- Elle pointe vers une clé unique, souvent la clé primaire.
- ON DELETE dit quoi faire à la suppression du parent.
