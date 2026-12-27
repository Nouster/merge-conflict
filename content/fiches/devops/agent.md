---
mot: AGENT
titre: "Agent de collecte"
niveau: 3
voir_aussi: [SILENCE, MONITORING, SLI]
docs:
  - titre: "Prometheus – Agent de collecte"
    url: https://prometheus.io/docs/instrumenting/exporters/
defis:
  - affirmation: "Un agent rend compte à un serveur central."
    reponse: vrai
    explication: "Il rend compte à un serveur central."
    phrase: "Sur chaque machine."
  - affirmation: "Un agent ne consomme aucune ressource."
    reponse: faux
    explication: "Un agent non mis à jour devient une porte d'entrée."
    phrase: "Un agent n'est pas neutre : il consomme des ressources et a des droits."
---

## Définition

Un **agent** est un programme placé sur une machine pour y collecter ou exécuter. Il rend compte à un serveur central.

## Analogie

Un correspondant sur place.

## En pratique

```yaml
kind: DaemonSet   # un agent par nœud
metadata:
  name: node-exporter
```

## Pièges courants

- Un agent n'est pas neutre : il consomme des ressources et a des droits.
- Un agent non mis à jour devient une porte d'entrée.

## À retenir

- Sur chaque machine.
- Rend compte au centre.
