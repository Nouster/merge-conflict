---
mot: ETRANGERE
titre: Clé étrangère
niveau: 2
voir_aussi: [CLE, JOINTURE, CONTRAINTE, DELETE]
docs:
  - titre: Documentation PostgreSQL – Constraints (Foreign Keys)
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "Il faut penser à indexer une colonne de clé étrangère."
    reponse: vrai
    explication: "Elle sert dans les jointures."
    phrase: "Oublier d'indexer la colonne de clé étrangère."
  - affirmation: "Mettre `ON DELETE CASCADE` sur toutes les clés étrangères est sans risque."
    reponse: faux
    explication: "Une suppression peut effacer bien plus que prévu."
    phrase: "Mettre `ON DELETE CASCADE` partout : une suppression peut effacer beaucoup plus que prévu."
---

## Définition

Une **clé étrangère** est une colonne qui fait **référence** à la clé primaire d'une autre table : `commande.client_id → client.id`. La base garantit qu'on ne peut pas créer une commande pour un client inexistant, ni supprimer un client qui a des commandes (sauf `ON DELETE CASCADE`).

## Analogie

Le numéro de chambre sur une clé d'hôtel : il doit correspondre à une chambre qui existe, sinon la clé ne sert à rien.

## En pratique

```sql
PRAGMA foreign_keys = ON;    -- SQLite : à activer explicitement
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (
    id        INTEGER PRIMARY KEY,
    client_id INTEGER NOT NULL REFERENCES client(id) ON DELETE CASCADE
);
INSERT INTO client VALUES (1, 'Ada');
INSERT INTO commande VALUES (10, 1);
-- INSERT INTO commande VALUES (11, 99);   → refusé : le client 99 n'existe pas
DELETE FROM client WHERE id = 1;            -- supprime aussi la commande 10 (CASCADE)
SELECT count(*) FROM commande;              -- 0
```

## Pièges courants

- Ne pas déclarer la clé étrangère « pour aller plus vite » : des commandes orphelines apparaissent.
- Mettre `ON DELETE CASCADE` partout : une suppression peut effacer beaucoup plus que prévu.
- Oublier d'indexer la colonne de clé étrangère.

## À retenir

- Référence vers une clé primaire.
- La base garantit la cohérence.
- Choisir consciemment le comportement à la suppression.
