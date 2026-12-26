---
mot: REFERENCE
titre: REFERENCE
niveau: 1
voir_aussi: [FOREIGN, ETRANGERE, PRIMARY]
docs:
  - titre: Documentation SQLite – Clés étrangères
    url: https://www.sqlite.org/foreignkeys.html
defis:
  - affirmation: "Dans SQLite, une clé étrangère est toujours vérifiée, même sans configuration."
    reponse: faux
    explication: "La vérification est désactivée par défaut ; il faut PRAGMA foreign_keys = ON."
    phrase: "Oublier `PRAGMA foreign_keys = ON` dans SQLite : la référence n'est alors pas contrôlée."
  - affirmation: "Par défaut, supprimer une ligne référencée par une clé étrangère est refusé."
    reponse: vrai
    explication: "Sans ON DELETE CASCADE, la base protège les lignes qui pointent encore vers elle."
    phrase: "La suppression du parent est refusée par défaut."
---

## Définition

Une **référence** est une clé étrangère : une colonne dont la valeur doit exister dans la colonne clé d'une **autre table**. Elle garantit que les liens entre tables restent valides.

## Analogie

Un numéro de client écrit sur une commande : il doit correspondre à un client existant, sinon la commande ne peut pas être rattachée.

## En pratique

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
CREATE TABLE commande (id INTEGER PRIMARY KEY, client_id INTEGER REFERENCES client(id));

INSERT INTO client VALUES (1, 'Ada');
INSERT INTO commande VALUES (10, 1);  -- valide : le client 1 existe
```

## Pièges courants

- Oublier `PRAGMA foreign_keys = ON` dans SQLite : la référence n'est alors pas contrôlée.
- Supprimer un client qui a des commandes : la base refuse, sauf si la clé est déclarée avec `ON DELETE CASCADE`.

## À retenir

- Une référence pointe vers la clé d'une autre table.
- Dans SQLite, activer la vérification.
- La suppression du parent est refusée par défaut.
