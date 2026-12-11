---
mot: POD
titre: Pod
niveau: 3
voir_aussi: [KUBERNETES, CONTENEUR, SIDECAR, PROBE]
docs:
  - titre: Documentation Kubernetes – Pods
    url: https://kubernetes.io/fr/docs/concepts/workloads/pods/
defis:
  - affirmation: "On joint un pod de façon fiable par son adresse IP."
    reponse: faux
    explication: "Elle change à chaque remplacement : il faut un Service."
    phrase: "Joindre un pod par son adresse IP : elle change à chaque remplacement, il faut un Service."
  - affirmation: "Un pod créé à la main n'est recréé par personne s'il disparaît."
    reponse: vrai
    explication: "Il faut un Deployment."
    phrase: "Créer des pods à la main : sans Deployment, personne ne les recrée."
---

## Définition

Un **pod** est la **plus petite unité** que Kubernetes déploie : un ou plusieurs conteneurs qui partagent la même adresse réseau et les mêmes volumes. Il est **jetable** : s'il meurt, un nouveau le remplace, avec une autre adresse.

## Analogie

Une cabine de bateau : une ou deux personnes y partagent la même porte et le même numéro ; si la cabine est condamnée, on en attribue une autre.

## En pratique

```bash
kubectl get pods
# api-7d9f8-x2kqp   1/1   Running   0   3m
kubectl logs api-7d9f8-x2kqp
kubectl delete pod api-7d9f8-x2kqp   # un neuf le remplace aussitôt
```

## Pièges courants

- Joindre un pod par son adresse IP : elle change à chaque remplacement, il faut un Service.
- Créer des pods à la main : sans Deployment, personne ne les recrée.

## À retenir

- La plus petite unité de Kubernetes.
- Jetable : jamais d'adresse fixe.
- Géré par un Deployment.
