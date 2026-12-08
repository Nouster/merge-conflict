---
mot: SCALABILITE
titre: Scalabilité
niveau: 3
voir_aussi: [KUBERNETES, ORCHESTRATION, MONITORING, RESILIENCE]
docs:
  - titre: Documentation Kubernetes – Horizontal Pod Autoscaling
    url: https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/
defis:
  - affirmation: "Une session gardée en mémoire d'une instance n'empêche pas d'ajouter des instances."
    reponse: faux
    explication: "Impossible d'en ajouter d'autres sans la perdre."
    phrase: "Garder la session utilisateur en mémoire d'une instance : impossible d'en ajouter d'autres."
  - affirmation: "Mettre l'application à l'échelle sans la base peut faire de la base le goulot."
    reponse: vrai
    explication: "Toute la chaîne doit suivre."
    phrase: "Mettre à l'échelle l'application sans la base de données, qui devient le goulot."
---

## Définition

La **scalabilité** est la capacité à **tenir plus de charge** en ajoutant des ressources. **Horizontale** : plus de machines ou de copies (le plus souple). **Verticale** : une machine plus puissante (simple, mais limité). Elle suppose des applications **sans état** local, pour que n'importe quelle copie puisse traiter n'importe quelle requête.

## Analogie

Ouvrir plus de caisses au supermarché quand la file s'allonge, plutôt que de demander à une seule caissière d'aller deux fois plus vite.

## En pratique

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
```

## Pièges courants

- Garder la session utilisateur en mémoire d'une instance : impossible d'en ajouter d'autres.
- Mettre à l'échelle l'application sans la base de données, qui devient le goulot.
- Ne jamais tester la montée en charge.

## À retenir

- Horizontale (plus de copies) ou verticale (plus puissant).
- Applications sans état.
- Automatique selon une métrique.
