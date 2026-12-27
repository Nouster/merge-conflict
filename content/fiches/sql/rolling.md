---
mot: ROLLING
titre: ROLLING
niveau: 3
voir_aussi: ["REPLICATION", "NODE", "CLUSTER"]
docs:
  - titre: "Documentation Kubernetes – Deployments"
    url: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
defis:
  - affirmation: "Une mise à jour glissante arrête toutes les instances en même temps."
    reponse: faux
    explication: "Elle remplace les instances une par une, pour garder du service."
    phrase: "Les instances sont remplacées une par une, il en reste toujours en service."
  - affirmation: "Pendant une mise à jour glissante, deux versions peuvent cohabiter quelques minutes."
    reponse: vrai
    explication: "Le code doit donc supporter les deux versions le temps de la transition."
    phrase: "Deux versions peuvent cohabiter quelques minutes."
---

## Définition

Une **mise à jour glissante** (rolling update) **remplace les instances une par une** : une partie du service reste en ligne pendant toute l'opération.

## Analogie

Changer les pneus d'un bus un par un, sans l'arrêter.

## En pratique

```text
# Kubernetes : mise à jour glissante
strategy:
  type: RollingUpdate   # réplicas mis à jour un par un
```

## Pièges courants

- Oublier que deux versions cohabitent pendant la transition : la base de données et l'API doivent les supporter.
- Ne pas prévoir de capacité en plus : avec peu de réplicas, la mise à jour fait baisser la capacité.

## À retenir

- Les instances sont remplacées une par une, il en reste toujours en service.
- Une instance à la fois.
- Le service reste en ligne.
- Deux versions peuvent cohabiter quelques minutes.
