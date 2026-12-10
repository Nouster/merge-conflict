---
mot: ROLLOUT
titre: Rollout
niveau: 2
voir_aussi: [DEPLOIEMENT, PROGRESSIF, ROLLBACK]
docs:
  - titre: "Kubernetes – Deployments : rolling update"
    url: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
defis:
  - affirmation: "Un rollout remplace toutes les instances en même temps."
    reponse: faux
    explication: "Il avance par petits groupes."
    phrase: "Un rollout avance par petits groupes d'instances."
  - affirmation: "On peut mettre un rollout en pause."
    reponse: vrai
    explication: "Pour observer avant de continuer."
    phrase: "On peut mettre un rollout en pause ou l'annuler."
---

## Définition

Un **rollout** est le **déploiement progressif** d'une nouvelle version : les instances sont remplacées **quelques-unes à la fois**. On le suit, on le met en pause, on l'annule.

## Analogie

Repeindre une maison pièce par pièce : on peut continuer à y vivre.

## En pratique

```bash
kubectl rollout status deployment/boutique
kubectl rollout pause deployment/boutique
```

## Pièges courants

- Ne pas surveiller les erreurs pendant qu'il avance.
- Le laisser finir alors que les nouvelles instances plantent.

## À retenir

- Un rollout avance par petits groupes d'instances.
- On peut mettre un rollout en pause ou l'annuler.
