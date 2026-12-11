---
mot: NAMESPACE
titre: Namespace
niveau: 3
voir_aussi: [KUBERNETES, POD, SECRET]
docs:
  - titre: Documentation Kubernetes – Namespaces
    url: https://kubernetes.io/fr/docs/concepts/overview/working-with-objects/namespaces/
defis:
  - affirmation: "Un namespace isole le réseau à lui seul."
    reponse: faux
    explication: "Sans règles réseau, ses pods joignent ceux des autres."
    phrase: "Pas une isolation réseau à lui seul."
  - affirmation: "Les droits et quotas se définissent par namespace."
    reponse: vrai
    explication: "C'est un espace isolé du cluster."
    phrase: "Noms, droits et quotas par namespace."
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
