---
mot: APPLY
titre: "kubectl apply"
niveau: 3
voir_aussi: [ETCD, ROLE, DAEMONSET]
docs:
  - titre: "Kubernetes – kubectl apply"
    url: https://kubernetes.io/docs/reference/kubectl/generated/kubectl_apply/
defis:
  - affirmation: "`kubectl apply` peut être rejoué."
    reponse: vrai
    explication: "**kubectl apply** envoie un manifeste et fait converger le cluster vers cet état."
    phrase: "Déclaratif."
  - affirmation: "Un `apply` réussi prouve que l'application tourne."
    reponse: faux
    explication: "Modifier à la main puis appliquer peut écraser le changement."
    phrase: "`apply` ne garantit pas que l'application démarre : il enregistre l'intention."
---

## Définition

**kubectl apply** envoie un manifeste et fait converger le cluster vers cet état.

## Analogie

Poser le nouveau plan sur la table de l'équipe.

## En pratique

```bash
kubectl apply -f deploy.yaml
kubectl diff -f deploy.yaml
```

## Pièges courants

- `apply` ne garantit pas que l'application démarre : il enregistre l'intention.
- Modifier à la main puis appliquer peut écraser le changement.

## À retenir

- Déclaratif.
- Rejouable.
