---
mot: CRD
titre: "CustomResourceDefinition"
niveau: 3
voir_aussi: [ARGOCD, CROSSPLANE]
docs:
  - titre: "Kubernetes – Ressources personnalisées"
    url: https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/
defis:
  - affirmation: "Créer une CRD suffit pour que Kubernetes agisse sur les nouveaux objets."
    reponse: faux
    explication: "Sans contrôleur, les objets sont seulement enregistrés."
    phrase: "Oublier le contrôleur : une CRD seule ne fait que stocker des objets."
  - affirmation: "Une CRD ajoute un nouveau type d'objet à l'API Kubernetes."
    reponse: vrai
    explication: "On peut ensuite utiliser `kubectl` sur ce type."
    phrase: "Une CRD ajoute un type à Kubernetes."
---

## Définition

Une **CRD** (CustomResourceDefinition) **ajoute un nouveau type d'objet** à l'API Kubernetes. C'est ainsi que des outils comme Argo CD ou Crossplane l'étendent.

## Analogie

Ajouter un nouveau formulaire au guichet : il est accepté et classé, mais il faut quelqu'un pour le traiter.

## En pratique

```bash
kubectl get crd  # liste les types ajoutés
kubectl explain application.spec
```

## Pièges courants

- Oublier le contrôleur : une CRD seule ne fait que stocker des objets.
- Appliquer un objet avant d'installer sa CRD : l'API ne connaît pas ce type.

## À retenir

- Une CRD ajoute un type à Kubernetes.
- Le contrôleur donne le comportement.
