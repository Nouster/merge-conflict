---
mot: FLUXCD
titre: Flux
niveau: 3
voir_aussi: [GITOPS, ARGOCD, AGENT]
docs:
  - titre: Documentation de Flux
    url: https://fluxcd.io/flux/
defis:
  - affirmation: "Flux a besoin d'une interface web pour fonctionner."
    reponse: faux
    explication: "Il se pilote en ressources Kubernetes."
    phrase: "Activer `prune` sans comprendre qu'un fichier supprimé du dépôt supprime la ressource."
  - affirmation: "Flux peut mettre à jour une version d'image dans le dépôt."
    reponse: vrai
    explication: "Automatiquement."
    phrase: "Il peut mettre à jour les images dans le dépôt."
---

## Définition

**Flux** est un contrôleur **GitOps** de la CNCF, sans interface graphique, piloté par des **ressources Kubernetes** (GitRepository, Kustomization). Il relit le dépôt à intervalle régulier et peut aussi mettre à jour les versions d'images dans Git.

## Analogie

Un robot jardinier qui suit le plan du potager, sans tableau de bord.

## En pratique

```yaml
apiVersion: kustomize.toolkit.fluxcd.io/v1
kind: Kustomization
metadata:
  name: apps
  namespace: flux-system
spec:
  interval: 5m
  path: ./apps/prod
  prune: true
  sourceRef:
    kind: GitRepository
    name: flux-system
```

## Pièges courants

- Activer `prune` sans comprendre qu'un fichier supprimé du dépôt supprime la ressource.
- Attendre l'intervalle au lieu de lancer `flux reconcile` pour tester.

## À retenir

- Flux synchronise le cluster depuis Git, sans interface.
- Il peut mettre à jour les images dans le dépôt.
