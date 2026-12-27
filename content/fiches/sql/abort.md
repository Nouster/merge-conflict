---
mot: ABORT
titre: ABORT
niveau: 3
voir_aussi: ["ROLLBACK", "COMMIT", "LOCK"]
docs:
  - titre: "Documentation PostgreSQL – ABORT"
    url: https://www.postgresql.org/docs/current/sql-abort.html
defis:
  - affirmation: "Après une erreur dans PostgreSQL, les requêtes suivantes de la transaction s'exécutent normalement."
    reponse: faux
    explication: "PostgreSQL refuse toute commande tant que la transaction n'est pas annulée."
    phrase: "PostgreSQL refuse tout jusqu'à `ROLLBACK`."
  - affirmation: "Dans PostgreSQL, `ABORT` annule la transaction, comme `ROLLBACK`."
    reponse: vrai
    explication: "C'est un synonyme : les deux instructions font la même chose."
    phrase: "`ABORT` = `ROLLBACK` dans PostgreSQL."
---

## Définition

Dans PostgreSQL, **`ABORT`** est un synonyme de `ROLLBACK` : il annule la transaction en cours. Après une erreur, la transaction reste en échec tant qu'on ne l'a pas annulée.

## Analogie

Une chaîne de montage où une pièce casse : on jette le lot entier, pas seulement la dernière pièce.

## En pratique

```text
BEGIN;
UPDATE compte SET solde = solde - 50 WHERE id = 1;
-- erreur ici : la transaction passe en état d'échec
SELECT 1;   -- ERROR: current transaction is aborted, commands ignored
ABORT;      -- annule tout ce qui a été fait depuis BEGIN
```

## Pièges courants

- Croire qu'après une erreur, les requêtes suivantes s'exécutent : PostgreSQL refuse tout jusqu'à `ROLLBACK`.
- Confondre l'action `ABORT` de SQLite, qui annule seulement l'instruction en cours, avec l'instruction de PostgreSQL.

## À retenir

- `ABORT` = `ROLLBACK` dans PostgreSQL.
- Après une erreur, il faut annuler la transaction.
- Le comportement varie selon le moteur : vérifier la doc.
