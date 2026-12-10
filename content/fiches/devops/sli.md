---
mot: SLI
titre: SLI (indicateur de service)
niveau: 3
voir_aussi: [SLO, SLA, PERCENTILE]
docs:
  - titre: Google SRE Book – Service Level Objectives
    url: https://sre.google/sre-book/service-level-objectives/
defis:
  - affirmation: "Le SLI est l'objectif à atteindre."
    reponse: faux
    explication: "C'est la mesure ; l'objectif est le SLO."
    phrase: "Le SLI est la mesure ; l'objectif est le SLO."
  - affirmation: "Un bon SLI se mesure du point de vue de l'utilisateur."
    reponse: vrai
    explication: "Ce qu'il vit vraiment."
    phrase: "Un bon SLI se mesure du point de vue de l'utilisateur."
---

## Définition

Un **SLI** (Service Level Indicator) est un **indicateur mesuré** de la qualité du service : part des requêtes réussies, part des requêtes en moins de 300 ms. On le compare à l'objectif (SLO).

## Analogie

Le chronomètre d'un coureur : il mesure ; l'objectif de temps est ailleurs.

## En pratique

```bash
# part des requêtes réussies sur 5 minutes (PromQL)
echo 'sum(rate(http_requests_total{code!~"5.."}[5m])) / sum(rate(http_requests_total[5m]))'
```

## Pièges courants

- Mesurer le CPU des serveurs au lieu de ce que vit l'utilisateur.
- Avoir vingt SLI : on ne sait plus lequel regarder.

## À retenir

- Le SLI est la mesure ; l'objectif est le SLO.
- Un bon SLI se mesure du point de vue de l'utilisateur.
