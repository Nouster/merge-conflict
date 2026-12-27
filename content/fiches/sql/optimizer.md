---
mot: OPTIMIZER
titre: OPTIMIZER
niveau: 3
voir_aussi: [PLANNER, ESTIMATE, COST]
docs:
  - titre: PostgreSQL – Planificateur et optimiseur
    url: https://www.postgresql.org/docs/current/planner-optimizer.html
defis:
  - affirmation: "L'optimiseur s'appuie sur des statistiques pour estimer le coût d'un plan."
    reponse: vrai
    explication: "Sans statistiques fiables, il choisit au hasard et se trompe."
    phrase: "L'optimiseur choisit sans exécuter : il estime le coût à partir des statistiques."
  - affirmation: "L'optimiseur exécute la requête puis choisit le plan le plus rapide."
    reponse: faux
    explication: "Il estime les coûts sans exécuter la requête."
    phrase: "L'optimiseur choisit sans exécuter : il estime le coût à partir des statistiques."
---

## Définition

L'**optimiseur** choisit le plan d'exécution le moins coûteux pour une requête. Il s'appuie sur des statistiques (nombre de lignes, valeurs fréquentes) pour estimer le coût de chaque plan : quel index utiliser, dans quel ordre joindre les tables.

## Analogie

Un GPS qui calcule l'itinéraire à partir des données de trafic : il ne roule pas les trajets, il les estime.

## En pratique

```text
-- Mettre les statistiques à jour
ANALYZE client;

-- Voir le plan choisi et son coût estimé
EXPLAIN SELECT * FROM client WHERE id = 3;
```

## Pièges courants

- Des statistiques périmées donnent un mauvais plan : lancer ANALYZE.
- Un plan lent n'est pas forcément un bug : vérifier d'abord les estimations avec `EXPLAIN ANALYZE`.

## À retenir

- L'optimiseur estime sans exécuter.
- Il dépend des statistiques : `ANALYZE` les rafraîchit.
- Le plan choisi se lit avec `EXPLAIN`.
- L'optimiseur choisit sans exécuter : il estime le coût à partir des statistiques.
