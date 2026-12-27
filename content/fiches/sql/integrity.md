---
mot: INTEGRITY
titre: INTEGRITY
niveau: 2
voir_aussi: [CONSTRAINT, VIOLATION]
docs:
  - titre: Documentation PostgreSQL – Contraintes d'intégrité
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
defis:
  - affirmation: "Dans SQLite, les clés étrangères sont vérifiées sans rien configurer."
    reponse: faux
    explication: "Il faut activer `PRAGMA foreign_keys = ON` pour qu'elles le soient."
    phrase: "Oublier `PRAGMA foreign_keys = ON` dans SQLite : les clés étrangères ne sont pas vérifiées par défaut."
  - affirmation: "Une clé étrangère garantit qu'une référence existe."
    reponse: vrai
    explication: "La base refuse une ligne qui pointe vers une ligne absente de la table parent."
    phrase: "Une clé étrangère garantit qu'une référence existe."
---

## Définition

L'**intégrité** est la garantie que les données respectent leurs règles et que les liens entre tables restent valides. Les contraintes (`NOT NULL`, `UNIQUE`, `CHECK`, clés étrangères) la font respecter par la base elle-même, pas seulement par l'application.

## Analogie

Le contrôleur à l'entrée d'un train : sans billet valable, on ne monte pas, quel que soit le voyageur.

## En pratique

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE client (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL);
CREATE TABLE commande (
  id INTEGER PRIMARY KEY,
  client_id INTEGER NOT NULL REFERENCES client(id),
  total REAL CHECK (total >= 0)
);
INSERT INTO client VALUES (1, 'ada@example.org');
INSERT INTO commande VALUES (10, 1, 20);
-- Refusé : client 99 inexistant
-- INSERT INTO commande VALUES (11, 99, 5);
```

## Pièges courants

- Compter sur l'application seule : un autre programme ou un script peut insérer des données incohérentes sans contrainte.
- Oublier `PRAGMA foreign_keys = ON` dans SQLite : les clés étrangères ne sont pas vérifiées par défaut.

## À retenir

- Les contraintes font respecter l'intégrité par la base.
- Une clé étrangère garantit qu'une référence existe.
