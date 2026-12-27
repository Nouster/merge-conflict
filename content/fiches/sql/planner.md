---
mot: PLANNER
titre: PLANNER
niveau: 3
voir_aussi: [OPTIMIZER, EXPLAIN, COST]
docs:
  - titre: PostgreSQL – Utiliser EXPLAIN
    url: https://www.postgresql.org/docs/current/using-explain.html
defis:
  - affirmation: "`EXPLAIN ANALYZE` affiche le temps de planification et celui d'exécution."
    reponse: vrai
    explication: "Deux lignes distinctes : Planning Time et Execution Time."
    phrase: "Le planificateur n'exécute pas la requête : il choisit un plan."
  - affirmation: "Le planificateur exécute la requête pour mesurer son coût."
    reponse: faux
    explication: "Il choisit un plan à partir d'estimations, sans exécuter."
    phrase: "Le planificateur n'exécute pas la requête : il choisit un plan."
---

## Définition

Le **planificateur** (planner) de PostgreSQL transforme une requête en plan d'exécution : ordre des jointures, index à utiliser, méthode de lecture. Son travail se voit dans `EXPLAIN` ; il n'exécute pas la requête pour choisir.

## Analogie

Le chef de cuisine qui écrit la séquence des préparations avant le service, sans cuisiner le plat pour vérifier.

## En pratique

```text
EXPLAIN ANALYZE SELECT * FROM client WHERE ville = 'Lyon';
-- Planning Time: 0.4 ms
-- Execution Time: 0.9 ms
```

## Pièges courants

- Le temps de planification est distinct du temps d'exécution : un plan long à décider peut être fréquent (requêtes préparées).
- Le planificateur se trompe si les statistiques sont anciennes.

## À retenir

- Le planificateur choisit un plan, il n'exécute pas.
- `EXPLAIN ANALYZE` donne la planification et l'exécution.
- Dans PostgreSQL, il joue le rôle de l'optimiseur.
- Le planificateur n'exécute pas la requête : il choisit un plan.
