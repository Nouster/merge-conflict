---
mot: SNAPSHOT
titre: SNAPSHOT
niveau: 2
voir_aussi: [MVCC, ISOLATION, TRANSACTION]
docs:
  - titre: Documentation PostgreSQL – niveaux d'isolation
    url: https://www.postgresql.org/docs/current/transaction-iso.html
defis:
  - affirmation: "« Un snapshot montre les données insérées après son début. »"
    reponse: faux
    explication: "Il fige les données telles qu'elles étaient au début."
    phrase: "Un snapshot ne montre pas les données validées après son début."
  - affirmation: "« Dans PostgreSQL, une transaction en `REPEATABLE READ` garde le même snapshot pendant toute sa durée. »"
    reponse: vrai
    explication: "C'est ce qui garantit une lecture cohérente."
    phrase: "Dans PostgreSQL, une transaction en `REPEATABLE READ` garde le même snapshot pendant toute sa durée."
---

## Définition

Un **snapshot** est une **vue figée** des données, telles qu'elles étaient à un instant donné. Dans PostgreSQL, une transaction en `REPEATABLE READ` garde le même snapshot pendant toute sa durée.

## Analogie

Une photo de la salle prise à 10 h : elle montre la salle à 10 h, même si les gens sortent ensuite.

## En pratique

```text
-- PostgreSQL
BEGIN ISOLATION LEVEL REPEATABLE READ;
SELECT COUNT(*) FROM commandes;   -- 120
-- une autre session insère 5 commandes ici
SELECT COUNT(*) FROM commandes;   -- toujours 120
COMMIT;
```

## Pièges courants

- Un snapshot ne montre pas les données validées après son début.
- Une transaction longue garde d'anciennes versions : elle gêne le nettoyage de la base (VACUUM dans PostgreSQL).

## À retenir

- Dans PostgreSQL, une transaction en `REPEATABLE READ` garde le même snapshot pendant toute sa durée.
- Le snapshot assure une lecture cohérente sans bloquer les écritures (MVCC).
- Garder les transactions courtes.
