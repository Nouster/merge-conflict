---
mot: CHART
titre: "Chart Helm"
niveau: 3
voir_aussi: [CONFIGMAP, OPERATOR, APPLY]
docs:
  - titre: "helm.sh – Chart Helm"
    url: https://helm.sh/docs/topics/charts/
defis:
  - affirmation: "Un chart Helm se paramètre par des valeurs."
    reponse: vrai
    explication: "Un **chart** est un paquet Helm : des modèles de manifestes et leurs valeurs."
    phrase: "Paquet Kubernetes."
  - affirmation: "La version du chart est toujours celle de l'application."
    reponse: faux
    explication: "Des valeurs par défaut dangereuses se propagent partout."
    phrase: "La version du chart n'est pas celle de l'application."
---

## Définition

Un **chart** est un paquet Helm : des modèles de manifestes et leurs valeurs.

## Analogie

Un kit de montage avec ses options.

## En pratique

```yaml
apiVersion: v2
name: api
version: 1.2.0
```

## Pièges courants

- La version du chart n'est pas celle de l'application.
- Des valeurs par défaut dangereuses se propagent partout.

## À retenir

- Paquet Kubernetes.
- Paramétré par des valeurs.
