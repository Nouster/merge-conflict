---
mot: OPERATOR
titre: "Opérateur Kubernetes"
niveau: 3
voir_aussi: [PROBE, CONFIGMAP, PENDING]
docs:
  - titre: "Kubernetes – Opérateur Kubernetes"
    url: https://kubernetes.io/docs/concepts/extend-kubernetes/operator/
defis:
  - affirmation: "Un opérateur agit en continu sur le cluster."
    reponse: vrai
    explication: "Un **opérateur** est un contrôleur qui gère une application grâce à des ressources personnalisées."
    phrase: "Contrôleur métier."
  - affirmation: "Un opérateur n'a besoin d'aucun droit."
    reponse: faux
    explication: "Il demande des droits étendus à surveiller."
    phrase: "Un opérateur n'est pas un simple modèle : il agit en continu."
---

## Définition

Un **opérateur** est un contrôleur qui gère une application grâce à des ressources personnalisées.

## Analogie

Un gardien spécialisé qui connaît la machine.

## En pratique

```yaml
apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
```

## Pièges courants

- Un opérateur n'est pas un simple modèle : il agit en continu.
- Il demande des droits étendus à surveiller.

## À retenir

- Contrôleur métier.
- Ressources personnalisées.
