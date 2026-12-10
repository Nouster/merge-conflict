---
mot: HPA
titre: HorizontalPodAutoscaler
niveau: 3
voir_aussi: [AUTOSCALING, REPLIQUE, POD]
docs:
  - titre: Kubernetes – Horizontal Pod Autoscaling
    url: https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/
defis:
  - affirmation: "Le HPA marche même si les pods ne déclarent pas leurs besoins en CPU."
    reponse: faux
    explication: "Il calcule en pourcentage de la demande."
    phrase: "Oublier les `requests` de CPU : le pourcentage n'a pas de base."
  - affirmation: "Le HPA ajuste le nombre de répliques entre un minimum et un maximum."
    reponse: vrai
    explication: "Selon une cible."
    phrase: "Le HPA ajuste le nombre de répliques entre un minimum et un maximum."
---

## Définition

Le **HPA** (HorizontalPodAutoscaler) ajuste **le nombre de répliques** d'un Deployment entre un minimum et un maximum, pour garder une métrique proche de sa cible (par exemple 70 % de CPU).

## Analogie

Un thermostat : il allume des radiateurs en plus quand il fait froid.

## En pratique

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: boutique
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: boutique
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

- Oublier les `requests` de CPU : le pourcentage n'a pas de base.
- Fixer aussi `replicas` dans le Deployment : les deux se battent.

## À retenir

- Le HPA ajuste le nombre de répliques entre un minimum et un maximum.
- Il compte en pourcentage de la demande déclarée par chaque pod.
