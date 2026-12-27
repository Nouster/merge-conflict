---
mot: LOCK
titre: LOCK
niveau: 3
voir_aussi: ["EXCLUSIVE", "CONCURRENCY", "COMMIT"]
docs:
  - titre: "Documentation PostgreSQL – Vue pg_locks"
    url: https://www.postgresql.org/docs/current/view-pg-locks.html
defis:
  - affirmation: "Une transaction ouverte sans `COMMIT` ne bloque jamais les autres."
    reponse: faux
    explication: "Elle garde ses verrous, qui peuvent bloquer d'autres transactions."
    phrase: "Une transaction restée ouverte garde ses verrous et bloque les autres."
  - affirmation: "Un verrou non accordé signifie qu'une transaction attend."
    reponse: vrai
    explication: "La vue `pg_locks` affiche ces attentes."
    phrase: "Un verrou non accordé (`granted = false`) signifie qu'une transaction attend."
---

## Définition

Un **verrou** est un mécanisme qui **réserve une table ou une ligne à une transaction** pour éviter les conflits. Dans PostgreSQL, la vue `pg_locks` liste les verrous en cours.

## Analogie

Une clé de salle de réunion : celui qui l'a garde la pièce, les autres attendent à la porte.

## En pratique

```text
-- Voir les transactions qui attendent un verrou (PostgreSQL)
SELECT * FROM pg_locks
WHERE NOT granted;
```

## Pièges courants

- Oublier qu'une transaction restée ouverte garde ses verrous : elle bloque les autres.
- Croire qu'un verrou ne concerne que les écritures : un verrou fort peut bloquer aussi les lectures.

## À retenir

- Une transaction restée ouverte garde ses verrous et bloque les autres.
- Un verrou non accordé (`granted = false`) signifie qu'une transaction attend.
- Un verrou réserve une donnée à une transaction.
- `pg_locks` montre les verrous et les attentes.
