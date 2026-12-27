---
mot: PLAN
titre: PLAN
niveau: 3
voir_aussi: ["EXPLAIN", "STALE", "OPTIMIZER"]
docs:
  - titre: "Documentation PostgreSQL – Utiliser EXPLAIN"
    url: https://www.postgresql.org/docs/current/using-explain.html
defis:
  - affirmation: "`EXPLAIN` exécute la requête et renvoie ses résultats."
    reponse: faux
    explication: "`EXPLAIN` montre seulement le plan, sans exécuter la requête."
    phrase: "`EXPLAIN` ne fait que montrer le plan."
  - affirmation: "`EXPLAIN ANALYZE` exécute réellement la requête."
    reponse: vrai
    explication: "Il ajoute les durées et les lignes réelles au plan."
    phrase: "`EXPLAIN ANALYZE` l'exécute."
---

## Définition

Le **plan d'exécution** est la **stratégie choisie par l'optimiseur** (parcours de table, index, type de jointure). `EXPLAIN` l'affiche sans exécuter la requête.

## Analogie

Un itinéraire GPS : on voit le trajet choisi avant de partir.

## En pratique

```text
EXPLAIN SELECT * FROM client WHERE ville = 'Lyon';
-- Seq Scan on client     (lecture de toute la table)
-- Index Scan using ...   (avec un index sur ville)
```

## Pièges courants

- Croire qu'`EXPLAIN` exécute la requête : il ne fait que montrer le plan (`EXPLAIN ANALYZE` l'exécute).
- Lire un plan sans regarder les statistiques : des statistiques périmées donnent un mauvais choix.

## À retenir

- `EXPLAIN` ne fait que montrer le plan.
- `EXPLAIN ANALYZE` l'exécute.
- `EXPLAIN` = le plan choisi.
- `EXPLAIN ANALYZE` = le plan exécuté.
