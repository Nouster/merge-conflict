---
mot: ATOMIC
titre: ATOMIC
niveau: 2
voir_aussi: [TRANSACTION, COMMIT, ROLLBACK]
docs:
  - titre: Documentation PostgreSQL – Transactions
    url: https://www.postgresql.org/docs/current/tutorial-transactions.html
defis:
  - affirmation: "Sans transaction, plusieurs `UPDATE` sont toujours annulés ensemble si l'un échoue."
    reponse: faux
    explication: "Sans transaction explicite, chaque instruction est validée seule (auto-commit)."
    phrase: "Croire qu'une erreur annule les `UPDATE` précédents : sans transaction, chaque instruction est validée seule."
  - affirmation: "Une transaction est atomique : tout ou rien."
    reponse: vrai
    explication: "Toutes ses opérations sont appliquées, ou aucune."
    phrase: "Une transaction est atomique : tout ou rien."
---

## Définition

L'**atomicité** est la propriété d'une transaction : toutes ses opérations sont appliquées, ou aucune ne l'est. Elle fait partie des propriétés ACID et protège la base contre une opération à moitié faite.

## Analogie

Un virement : le débit d'un compte sans le crédit de l'autre serait une erreur. Les deux ont lieu ensemble, ou ni l'un ni l'autre.

## En pratique

```sql
CREATE TABLE compte (nom TEXT PRIMARY KEY, solde INTEGER);
INSERT INTO compte VALUES ('Ada', 100), ('Alan', 0);

BEGIN;
UPDATE compte SET solde = solde - 40 WHERE nom = 'Ada';
UPDATE compte SET solde = solde + 40 WHERE nom = 'Alan';
COMMIT;  -- les deux changements sont appliqués ensemble
```

## Pièges courants

- Croire qu'une erreur annule les `UPDATE` précédents : sans transaction, chaque instruction est validée seule.
- Oublier `COMMIT` : sans validation, les changements sont annulés et ne sont pas conservés.

## À retenir

- Une transaction est atomique : tout ou rien.
- `BEGIN`, puis `COMMIT` pour valider ou `ROLLBACK` pour annuler.
