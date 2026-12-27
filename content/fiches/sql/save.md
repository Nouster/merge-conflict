---
mot: SAVE
titre: SAVE
niveau: 1
voir_aussi: ["SAVEPOINT", "TRANSACTION", "ROLLBACK"]
docs:
  - titre: "Documentation PostgreSQL – SAVEPOINT"
    url: https://www.postgresql.org/docs/current/sql-savepoint.html
defis:
  - affirmation: "Le verbe « save » est une commande SQL standard pour créer un point de reprise."
    reponse: faux
    explication: "Le point de reprise s’écrit SAVEPOINT."
    phrase: "Chercher une commande `SAVE` : elle n’existe pas en SQL standard (MS SQL Server a `SAVE TRANSACTION`)."
  - affirmation: "`ROLLBACK TO nom` revient au point de reprise sans annuler toute la transaction."
    reponse: vrai
    explication: "COMMIT, lui, valide la transaction."
    phrase: "`SAVEPOINT` pose un point."
---

## Définition

**Save** (enregistrer) n’est pas une commande SQL standard. Le point de reprise s’écrit **`SAVEPOINT nom`** : `ROLLBACK TO nom` revient à ce point sans annuler toute la transaction.

## Analogie

Une partie de jeu vidéo : on sauvegarde avant un passage difficile, et on revient à ce point en cas d’échec.

## En pratique

```sql
CREATE TABLE compte (id INTEGER PRIMARY KEY, solde INTEGER);
INSERT INTO compte VALUES (1, 100);

BEGIN;
UPDATE compte SET solde = solde - 30 WHERE id = 1;
SAVEPOINT avant_frais;
UPDATE compte SET solde = solde - 500 WHERE id = 1;
ROLLBACK TO avant_frais;
COMMIT;

SELECT solde FROM compte;
```

## Pièges courants

- Chercher une commande `SAVE` : elle n’existe pas en SQL standard (MS SQL Server a `SAVE TRANSACTION`).
- Oublier qu’un point de reprise n’existe que dans la transaction en cours.

## À retenir

- `SAVEPOINT` pose un point.
- `ROLLBACK TO` revient au point.
- `COMMIT` valide la transaction.
