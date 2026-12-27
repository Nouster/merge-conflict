---
mot: QUEUE
titre: QUEUE (file de tâches)
niveau: 3
voir_aussi: [NOWAIT, LOCK, WORKER]
docs:
  - titre: Documentation PostgreSQL – SELECT
    url: https://www.postgresql.org/docs/current/sql-select.html
defis:
  - affirmation: "Sans SKIP LOCKED, les workers traitent la file en parallèle sans attendre."
    reponse: faux
    explication: "Ils attendent tous la même ligne : la file se traite l'un après l'autre."
    phrase: "Sans `SKIP LOCKED`, tous les workers attendent la même ligne : la file se traite l'un après l'autre."
  - affirmation: "Une transaction restée ouverte bloque sa tâche pour les autres workers."
    reponse: vrai
    explication: "Le verrou tient jusqu'au COMMIT ou ROLLBACK."
    phrase: "Une transaction restée ouverte bloque sa tâche pour tous les autres workers : garder les transactions courtes."
---

## Définition

Une **file** (queue) de tâches stockée dans une table permet à plusieurs workers de traiter des travaux sans les prendre deux fois. `FOR UPDATE SKIP LOCKED` fait ignorer aux workers les lignes déjà prises par un autre.

## Analogie

Des caissiers qui servent chacun le prochain client libre : personne ne sert deux fois le même client, et personne n'attend si une autre caisse est ouverte.

## En pratique

```text
-- PostgreSQL : un worker prend la prochaine tâche libre
BEGIN;
SELECT id, payload FROM job
WHERE statut = 'EN_ATTENTE'
ORDER BY id
LIMIT 1
FOR UPDATE SKIP LOCKED;
-- puis UPDATE job SET statut = 'EN_COURS' WHERE id = ... ; COMMIT;
```

## Pièges courants

- Sans `SKIP LOCKED`, tous les workers attendent la même ligne : la file se traite l'un après l'autre.
- Une transaction restée ouverte bloque sa tâche pour tous les autres workers : garder les transactions courtes.

## À retenir

- `FOR UPDATE SKIP LOCKED` : une file de tâches sans attente.
- Une tâche = une transaction courte.
- Sans `ORDER BY`, l'ordre de traitement n'est pas garanti.
