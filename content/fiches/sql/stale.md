---
mot: STALE
titre: STALE
niveau: 3
voir_aussi: ["PLAN", "EXPLAIN", "OPTIMIZER"]
docs:
  - titre: "Documentation PostgreSQL – ANALYZE"
    url: https://www.postgresql.org/docs/current/sql-analyze.html
defis:
  - affirmation: "Des statistiques périmées ne changent jamais le plan choisi."
    reponse: faux
    explication: "Une estimation fausse peut faire choisir un mauvais plan."
    phrase: "Des statistiques périmées font choisir un mauvais plan."
  - affirmation: "`ANALYZE` recalcule les statistiques utilisées par le planificateur."
    reponse: vrai
    explication: "Sans statistiques à jour, l'optimiseur devine mal."
    phrase: "`ANALYZE` recalcule les statistiques."
---

## Définition

Des **statistiques périmées** sont des chiffres (nombre de lignes, répartition des valeurs) qui **ne reflètent plus la table**. Le planificateur s'en sert pour choisir le plan : `ANALYZE` les recalcule.

## Analogie

Un plan de métro daté d'avant l'ouverture d'une ligne : l'itinéraire proposé n'est plus le bon.

## En pratique

```text
EXPLAIN ANALYZE SELECT * FROM commande WHERE statut = 'ouvert';
-- rows=1 (actual rows=900000)  -> statistiques périmées
ANALYZE commande;   -- PostgreSQL : met à jour les statistiques
```

## Pièges courants

- Croire que les statistiques se mettent à jour à chaque écriture : elles sont recalculées par `ANALYZE` ou l'autovacuum.
- Lire une estimation fausse dans le plan sans la corriger : le mauvais plan reste.

## À retenir

- Des statistiques périmées font choisir un mauvais plan.
- `ANALYZE` recalcule les statistiques.
- Statistiques périmées = mauvais plan.
- `ANALYZE` les recalcule.
