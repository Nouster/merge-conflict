---
mot: QUOTA
titre: Quota de ressources
niveau: 3
voir_aussi: [NAMESPACE, CGROUP, HPA]
docs:
  - titre: Kubernetes – Resource Quotas
    url: https://kubernetes.io/docs/concepts/policy/resource-quotas/
defis:
  - affirmation: "Un quota limite un seul pod."
    reponse: faux
    explication: "Il limite tout un namespace."
    phrase: "Un quota limite tout un namespace."
  - affirmation: "Avec un quota de CPU, chaque pod doit déclarer ses besoins."
    reponse: vrai
    explication: "Sinon il est refusé."
    phrase: "Avec un quota de CPU, chaque pod doit déclarer ses besoins."
---

## Définition

Un **quota** fixe un **plafond de ressources** pour tout un **namespace** : CPU, mémoire, nombre de pods. Une équipe ne peut pas prendre toutes les machines du cluster.

## Analogie

Le budget d'un service dans une entreprise : on dépense comme on veut, dans la limite.

## En pratique

```yaml
apiVersion: v1
kind: ResourceQuota
metadata:
  name: equipe-boutique
  namespace: boutique
spec:
  hard:
    requests.cpu: "20"
    requests.memory: 40Gi
    pods: "50"
```

## Pièges courants

- Un quota trop serré : l'autoscaling ne peut plus ajouter de pods au pic.
- Oublier de déclarer les besoins des pods : ils sont refusés.

## À retenir

- Un quota limite tout un namespace.
- Avec un quota de CPU, chaque pod doit déclarer ses besoins.
