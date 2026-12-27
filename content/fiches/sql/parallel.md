---
mot: PARALLEL
titre: Requête parallèle
niveau: 3
voir_aussi: [EXPLAIN, BTREE]
docs:
  - titre: Documentation PostgreSQL – Requêtes parallèles
    url: https://www.postgresql.org/docs/current/parallel-query.html
defis:
  - affirmation: "Une requête parallèle est toujours plus rapide qu'une requête séquentielle."
    reponse: faux
    explication: "Démarrer et coordonner les workers coûte du temps : sur une petite table, c'est plus lent."
    phrase: "Croire qu'une requête courte gagne toujours à être parallélisée : le démarrage des workers coûte du temps."
  - affirmation: "`max_parallel_workers_per_gather` règle le nombre de workers par `Gather`."
    reponse: vrai
    explication: "C'est le plafond de workers pour un même nœud `Gather`."
    phrase: "Réglé par `max_parallel_workers_per_gather`."
---

## Définition

Une **requête parallèle** est exécutée par plusieurs processus **workers** en même temps, chacun sur une partie des lignes. Un nœud `Gather` rassemble leurs résultats. Dans `EXPLAIN`, le mot `Parallel` marque ce découpage.

## Analogie

Des caissiers qui encaissent chacun une file du supermarché, puis un chef de caisse additionne les tickets. Limite : ça ne vaut la peine que si la tâche est assez grosse pour payer la coordination.

## En pratique

```text
Gather
  Workers Planned: 2
  ->  Parallel Seq Scan on vente
```

```text
SET max_parallel_workers_per_gather = 4;
```

## Pièges courants

- Croire qu'une requête courte gagne toujours à être parallélisée : le démarrage des workers coûte du temps.
- Lire `Parallel` dans le plan sans repérer le `Gather` qui rassemble les résultats.
- Confondre les workers avec des requêtes : un réglage limite les processus d'une seule requête.

## À retenir

- `Gather` rassemble les résultats des workers.
- Utile pour les grosses lectures (scan, agrégat).
- Réglé par `max_parallel_workers_per_gather`.
