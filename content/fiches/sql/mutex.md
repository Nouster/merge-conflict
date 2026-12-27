---
mot: MUTEX
titre: MUTEX
niveau: 3
voir_aussi: [LATCH, LOCK, CONCURRENCY]
docs:
  - titre: PostgreSQL – Statistiques et événements d'attente
    url: https://www.postgresql.org/docs/current/monitoring-stats.html
defis:
  - affirmation: "Un mutex permet à un seul fil d'exécution d'entrer dans une section protégée."
    reponse: vrai
    explication: "L'exclusion mutuelle : un seul à la fois dans la section."
    phrase: "Un mutex permet à un seul fil d'entrer dans la section protégée."
  - affirmation: "Un mutex se relâche au COMMIT de la transaction."
    reponse: faux
    explication: "Il protège une opération interne, sans rapport avec la transaction."
    phrase: "Il dure le temps d'une opération, pas la transaction."
---

## Définition

Un **mutex** (exclusion mutuelle) garantit qu'un seul processus ou fil d'exécution à la fois entre dans une section protégée. Dans un moteur de base, c'est un verrou interne, très court, qui ne protège pas les données des transactions.

## Analogie

La clé unique des toilettes d'un café : une seule personne à la fois, pour le temps d'une visite.

## En pratique

```text
-- PostgreSQL : que font les sessions en attente ?
SELECT wait_event_type, wait_event FROM pg_stat_activity;
-- LWLock | BufferMapping
```

## Pièges courants

- Un mutex ne se voit pas dans les verrous de ligne : c'est un verrou interne, court.
- Il ne se règle pas par le code applicatif ; une forte attente se diagnostique, puis se réduit en changeant la charge.

## À retenir

- Un mutex permet à un seul fil d'entrer dans une section protégée.
- Il dure le temps d'une opération, pas la transaction.
- Dans PostgreSQL, les attentes internes apparaissent comme LWLock.
- Un mutex permet à un seul fil d'entrer dans la section protégée.
