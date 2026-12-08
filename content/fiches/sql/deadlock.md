---
mot: DEADLOCK
titre: Deadlock (interblocage)
niveau: 3
voir_aussi: [VERROU, TRANSACTION, ROLLBACK]
docs:
  - titre: Documentation PostgreSQL – Deadlocks
    url: https://www.postgresql.org/docs/current/explicit-locking.html#LOCKING-DEADLOCKS
defis:
  - affirmation: "Après un deadlock, la base relance toute seule la transaction annulée."
    reponse: faux
    explication: "C'est à l'application de la relancer."
    phrase: "Ne pas prévoir de nouvel essai : la transaction annulée par la base doit être relancée par l'application."
  - affirmation: "Verrouiller toujours dans le même ordre évite les deadlocks."
    reponse: vrai
    explication: "Deux transactions ne s'attendent plus en cercle."
    phrase: "Verrouiller toujours dans le même ordre."
---

## Définition

Un **deadlock** (interblocage) arrive quand deux transactions **s'attendent mutuellement** : chacune tient un verrou dont l'autre a besoin. La base le détecte et **annule l'une des deux** pour débloquer l'autre.

## Analogie

Deux voitures face à face dans une ruelle, chacune attendant que l'autre recule : il faut qu'un arbitre en fasse reculer une.

## En pratique

```sql
CREATE TABLE compte (id INTEGER PRIMARY KEY, solde INTEGER);
INSERT INTO compte VALUES (1, 100), (2, 100);

-- Session A : UPDATE compte 1, puis compte 2
-- Session B : UPDATE compte 2, puis compte 1  → chacune attend l'autre : deadlock
-- La parade : toujours verrouiller dans le même ordre (par id croissant)
BEGIN;
UPDATE compte SET solde = solde - 10 WHERE id = 1;
UPDATE compte SET solde = solde + 10 WHERE id = 2;
COMMIT;
```

## Pièges courants

- Ne pas prévoir de nouvel essai : la transaction annulée par la base doit être relancée par l'application.
- Garder une transaction ouverte pendant un appel réseau : les verrous durent, les deadlocks se multiplient.

## À retenir

- Deux transactions qui s'attendent l'une l'autre.
- La base en annule une : il faut la relancer.
- Verrouiller toujours dans le même ordre.
