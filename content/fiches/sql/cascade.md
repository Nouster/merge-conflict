---
mot: CASCADE
titre: ON DELETE CASCADE
niveau: 3
voir_aussi: [ETRANGERE, INTEGRITE, DELETE]
docs:
  - titre: Documentation PostgreSQL – Foreign Keys
    url: https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK
defis:
  - affirmation: "Un seul `DELETE` en cascade peut vider des tables entières."
    reponse: vrai
    explication: "D'où la prudence."
    phrase: "La mettre partout par confort : un seul `DELETE` peut vider des tables entières."
  - affirmation: "`CASCADE` est le comportement par défaut d'une clé étrangère."
    reponse: faux
    explication: "Le défaut est `RESTRICT`."
    phrase: "Sinon `RESTRICT`, le comportement par défaut."
---

## Définition

**`ON DELETE CASCADE`** sur une clé étrangère **propage la suppression** : effacer un client efface automatiquement ses commandes. Sans cette option, la base refuse de supprimer une ligne encore référencée.

## Analogie

Démolir un immeuble démolit aussi ses balcons : ils n'ont pas de sens sans lui.

## En pratique

```sql
PRAGMA foreign_keys = ON;   -- SQLite : les clés étrangères sont désactivées par défaut
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY,
  client_id INTEGER REFERENCES client(id) ON DELETE CASCADE);
INSERT INTO client VALUES (1, 'Ada');
INSERT INTO commande VALUES (10, 1), (11, 1);
DELETE FROM client WHERE id = 1;
SELECT COUNT(*) FROM commande;   -- 0 : les commandes ont suivi
```

## Pièges courants

- La mettre partout par confort : un seul `DELETE` peut vider des tables entières.
- L'utiliser pour des données à garder (factures) : il fallait `RESTRICT` ou une suppression logique.

## À retenir

- Supprimer le parent supprime les enfants.
- Seulement quand les enfants n'ont aucun sens seuls.
- Sinon `RESTRICT`, le comportement par défaut.
