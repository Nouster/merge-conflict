---
mot: ATOMICITY
titre: Atomicité
niveau: 3
voir_aussi: [ROLLBACK, COMMIT]
docs:
  - titre: Documentation PostgreSQL – Tutoriel sur les transactions
    url: https://www.postgresql.org/docs/current/tutorial-transactions.html
defis:
  - affirmation: "Sans BEGIN, une suite d'instructions UPDATE est toujours annulée en bloc si la deuxième échoue."
    reponse: faux
    explication: "En mode auto-commit, chaque instruction est validée seule dès qu'elle réussit."
    phrase: "Croire qu'une seule instruction isolée est atomique parmi plusieurs : sans BEGIN… COMMIT, chaque instruction est validée seule."
  - affirmation: "Une transaction est tout ou rien : soit toutes ses opérations sont appliquées, soit aucune."
    reponse: vrai
    explication: "C'est la définition de l'atomicité, le A de ACID."
    phrase: "Une transaction est tout ou rien"
---

## Définition

L'**atomicité** garantit qu'une transaction est **tout ou rien** : soit toutes ses opérations sont appliquées, soit aucune ne l'est. C'est le A de ACID. Elle évite qu'une panne laisse une opération à moitié faite.

## Analogie

Un virement : on ne retire pas l'argent d'un compte sans le déposer sur l'autre. Si le dépôt échoue, le retrait est annulé.

## En pratique

```sql
CREATE TABLE compte (id INTEGER PRIMARY KEY, solde INTEGER NOT NULL CHECK (solde >= 0));
INSERT INTO compte VALUES (1, 100), (2, 0);

BEGIN;
UPDATE compte SET solde = solde - 30 WHERE id = 1;
UPDATE compte SET solde = solde + 30 WHERE id = 2;
ROLLBACK; -- rien n'est appliqué : les deux soldes restent 100 et 0
SELECT * FROM compte;
```

## Pièges courants

- Croire qu'une seule instruction isolée est atomique parmi plusieurs : sans BEGIN… COMMIT, chaque instruction est validée seule.
- Oublier qu'après une erreur dans une transaction PostgreSQL refuse la suite tant qu'on n'a pas fait ROLLBACK.

## À retenir

- Une transaction est tout ou rien.
- BEGIN ouvre, COMMIT valide, ROLLBACK annule tout.
- Les opérations qui vont ensemble partagent la même transaction.
