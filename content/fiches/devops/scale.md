---
mot: SCALE
titre: "Mise à l'échelle"
niveau: 3
voir_aussi: [NAMESPACE, EXEC, REMOVE]
docs:
  - titre: "Kubernetes – Mise à l'échelle"
    url: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
defis:
  - affirmation: "Des instances sans état se multiplient facilement."
    reponse: vrai
    explication: "**Scaler** change le nombre d'instances d'un service."
    phrase: "Plus ou moins d'instances."
  - affirmation: "Un autoscaler ne touche jamais au nombre de répliques."
    reponse: faux
    explication: "Des données locales empêchent d'ajouter des instances."
    phrase: "Un autoscaler peut annuler un changement manuel."
---

## Définition

**Scaler** change le nombre d'instances d'un service.

## Analogie

Ajouter des serveurs en salle.

## En pratique

```bash
kubectl scale deployment/api --replicas=5
```

## Pièges courants

- Un autoscaler peut annuler un changement manuel.
- Des données locales empêchent d'ajouter des instances.

## À retenir

- Plus ou moins d'instances.
- Sans état de préférence.
