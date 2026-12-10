---
mot: HORIZONTAL
titre: Scalabilité horizontale
niveau: 3
voir_aussi: [VERTICAL, REPLIQUE, SANSETAT]
docs:
  - titre: Kubernetes – Horizontal Pod Autoscaling
    url: https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/
defis:
  - affirmation: "Toute appli peut grandir horizontalement telle quelle."
    reponse: faux
    explication: "Il faut qu'elle soit sans état."
    phrase: "Il faut que l'appli soit sans état."
  - affirmation: "Grandir horizontalement améliore aussi la résistance aux pannes."
    reponse: vrai
    explication: "Une copie tombe, les autres servent."
    phrase: "Grandir horizontalement améliore aussi la résistance aux pannes."
---

## Définition

La **scalabilité horizontale** consiste à **ajouter des machines identiques** derrière un répartiteur. Presque sans limite, elle suppose une appli **sans état**.

## Analogie

Ouvrir d'autres caisses plutôt que d'embaucher un caissier plus rapide.

## En pratique

```bash
kubectl scale deployment boutique --replicas=6
```

## Pièges courants

- Garder des sessions en mémoire : chaque copie a un panier différent.
- Oublier que la base derrière doit aussi tenir la charge.

## À retenir

- Il faut que l'appli soit sans état.
- Grandir horizontalement améliore aussi la résistance aux pannes.
