---
mot: KUBECTL
titre: kubectl
niveau: 3
voir_aussi: [KUBERNETES, MANIFESTE, POD]
docs:
  - titre: Kubernetes – kubectl reference
    url: https://kubernetes.io/docs/reference/kubectl/
defis:
  - affirmation: "`kubectl` se connecte en SSH aux nœuds."
    reponse: faux
    explication: "Il appelle l'API du cluster."
    phrase: "`kubectl` appelle l'API du cluster."
  - affirmation: "`kubectl describe` montre les événements d'un objet."
    reponse: vrai
    explication: "Utile quand un pod ne démarre pas."
    phrase: "`kubectl describe` montre les événements d'un objet."
---

## Définition

`kubectl` est l'**outil en ligne de commande** de Kubernetes. Il parle à l'**API du cluster** : lister, créer, modifier, supprimer des objets, lire des logs.

## Analogie

La télécommande du cluster : on appuie, l'API exécute.

## En pratique

```bash
kubectl get pods -n boutique
kubectl describe pod boutique-7f9c -n boutique
kubectl logs -f deploy/boutique -n boutique
```

## Pièges courants

- Se tromper de contexte et lancer une commande sur la prod.
- Modifier des objets à la main au lieu de changer le manifeste.

## À retenir

- `kubectl` appelle l'API du cluster.
- `kubectl describe` montre les événements d'un objet.
