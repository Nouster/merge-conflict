---
mot: ESTIMATE
titre: ESTIMATE (estimation de lignes)
niveau: 3
voir_aussi: [COST, PLAN, OPTIMIZER]
docs:
  - titre: Documentation PostgreSQL – Statistiques du planificateur
    url: https://www.postgresql.org/docs/current/planner-stats.html
defis:
  - affirmation: "Une estimation fausse fait échouer la requête."
    reponse: faux
    explication: "La requête donne le bon résultat, mais souvent plus lentement."
    phrase: "Une estimation fausse ne fait pas d'erreur : la requête donne le bon résultat, mais souvent plus lentement."
  - affirmation: "Une mauvaise estimation se corrige avec ANALYZE sous PostgreSQL."
    reponse: vrai
    explication: "ANALYZE met à jour les statistiques utilisées par le planificateur."
    phrase: "Une mauvaise estimation se corrige en mettant à jour les statistiques, par `ANALYZE` sous PostgreSQL."
---

## Définition

L'**estimation** est le nombre de lignes que le planificateur prévoit à chaque étape, à partir des statistiques de la table. Quand elle s'écarte beaucoup du réel, le plan choisi est souvent mauvais.

## Analogie

Un GPS qui calcule le temps de trajet avec des vitesses moyennes : sur une route en travaux, il se trompe et propose un mauvais itinéraire.

## En pratique

```text
EXPLAIN ANALYZE SELECT * FROM commande WHERE statut = 'OUVERTE';
-- Seq Scan on commande  (cost=0.00..180.00 rows=100 width=40)
--   (actual time=0.01..4.20 rows=5000 loops=1)
-- rows=100 estimé, 5000 réels : écart à corriger
```

## Pièges courants

- Une mauvaise estimation se corrige en mettant à jour les statistiques, par `ANALYZE` sous PostgreSQL.
- Une estimation fausse ne fait pas d'erreur : la requête donne le bon résultat, mais souvent plus lentement.

## À retenir

- `rows=` est une prévision ; `actual rows=` est le réel : toujours comparer les deux.
- Lancer `ANALYZE` après un gros chargement de données.
- Un plan dépend des statistiques : elles doivent être à jour.
