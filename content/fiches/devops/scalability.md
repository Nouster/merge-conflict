---
mot: SCALABILITY
titre: "Scalabilité"
niveau: 3
voir_aussi: [ELASTIC, SPIKE, HPA]
docs:
  - titre: "Kubernetes – Scalabilité"
    url: https://kubernetes.io/docs/concepts/workloads/autoscaling/
defis:
  - affirmation: "Un goulot unique limite la montée en charge."
    reponse: vrai
    explication: "La **scalabilité** est la capacité à tenir plus de charge en ajoutant des ressources."
    phrase: "Croître avec la charge."
  - affirmation: "Ajouter des machines règle tout."
    reponse: faux
    explication: "Optimiser avant de mesurer fait perdre du temps."
    phrase: "Ajouter des machines ne suffit pas : un goulot unique reste."
---

## Définition

La **scalabilité** est la capacité à tenir plus de charge en ajoutant des ressources.

## Analogie

Ouvrir des caisses quand la file grossit.

## En pratique

```bash
kubectl scale deploy/api --replicas=6
```

## Pièges courants

- Ajouter des machines ne suffit pas : un goulot unique reste.
- Optimiser avant de mesurer fait perdre du temps.

## À retenir

- Croître avec la charge.
- Vérifier par des tests.
