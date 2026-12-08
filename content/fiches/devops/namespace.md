---
mot: NAMESPACE
titre: Namespace
niveau: 3
voir_aussi: [KUBERNETES, POD, SECRET]
docs:
  - titre: Documentation Kubernetes – Namespaces
    url: https://kubernetes.io/fr/docs/concepts/overview/working-with-objects/namespaces/
---

## Définition

Un **namespace** découpe un cluster Kubernetes en **espaces isolés** : chaque équipe ou environnement a le sien, avec ses ressources, ses droits et ses quotas. Deux ressources peuvent porter le même nom dans deux namespaces différents.

## Analogie

Les étages d'un immeuble de bureaux : chaque entreprise a son étage, et deux entreprises peuvent avoir chacune une « salle de réunion A ».

## En pratique

```bash
kubectl create namespace recette
kubectl apply -f api.yaml -n recette
kubectl get pods -n recette
```

## Pièges courants

- Croire qu'il isole le réseau : sans règles réseau, les pods d'un namespace joignent ceux d'un autre.
- Tout déployer dans `default`.

## À retenir

- Un espace isolé dans un même cluster.
- Noms, droits et quotas par namespace.
- Pas une isolation réseau à lui seul.
