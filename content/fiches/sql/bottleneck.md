---
mot: BOTTLENECK
titre: BOTTLENECK (goulot d'étranglement)
niveau: 3
voir_aussi: [CACHE, COST, SPILL]
docs:
  - titre: Documentation PostgreSQL – Surveillance du système
    url: https://www.postgresql.org/docs/current/monitoring.html
defis:
  - affirmation: "Ajouter du processeur accélère toujours la base."
    reponse: faux
    explication: "Si le disque est saturé, le processeur supplémentaire attend le disque."
    phrase: "Ajouter du processeur quand le disque est saturé ne rend pas la base plus rapide."
  - affirmation: "Il faut mesurer la ressource saturée avant d'optimiser une requête."
    reponse: vrai
    explication: "Sans mesure, on optimise souvent le mauvais endroit."
    phrase: "Optimiser la requête la plus lente sans mesurer quelle ressource elle sature."
---

## Définition

Un **goulot d'étranglement** est la ressource qui limite le débit d'un système : celle qui est saturée pendant que les autres attendent. Trouver le goulot, c'est savoir quoi améliorer avant de toucher à tout.

## Analogie

Une bouteille qui se vide lentement : le débit dépend du col, pas de la taille du corps. Élargir le corps ne change rien.

## En pratique

```text
# top : CPU à 5 %, beaucoup d'attente disque
# iostat : disque utilisé à 100 %
# Conclusion : le goulot est le disque (I/O), pas le processeur
```

## Pièges courants

- Ajouter du processeur quand le disque est saturé ne rend pas la base plus rapide.
- Optimiser la requête la plus lente sans mesurer quelle ressource elle sature.

## À retenir

- Le goulot est la ressource saturée, pas forcément celle qui paraît la plus lente.
- Mesurer avant de modifier : processeur, mémoire, disque, réseau.
- Un seul goulot à la fois : le corriger révèle souvent le suivant.
