---
mot: REPLIQUE
titre: Réplique
niveau: 3
voir_aussi: [HPA, POD, RESILIENCE]
docs:
  - titre: Kubernetes – ReplicaSet
    url: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/
defis:
  - affirmation: "Une seule réplique suffit si le serveur est solide."
    reponse: faux
    explication: "Le moindre redémarrage coupe alors le service."
    phrase: "Une seule réplique : le moindre redémarrage coupe le service."
  - affirmation: "Les répliques doivent être sans état."
    reponse: vrai
    explication: "N'importe laquelle peut répondre."
    phrase: "Les répliques doivent être sans état."
---

## Définition

Une **réplique** est une **copie identique** d'une appli qui tourne en parallèle des autres. `replicas: 3` en lance trois : on survit à la perte de l'une et on partage la charge.

## Analogie

Les caisses d'un magasin : si l'une tombe en panne, les autres continuent.

## En pratique

```bash
kubectl scale deployment boutique --replicas=3
kubectl get pods -l app=boutique
```

## Pièges courants

- Une seule réplique en prod : chaque mise à jour coupe le service.
- Des répliques qui gardent des sessions en mémoire.

## À retenir

- Une seule réplique : le moindre redémarrage coupe le service.
- Les répliques doivent être sans état.
