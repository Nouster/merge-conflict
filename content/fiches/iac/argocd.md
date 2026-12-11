---
mot: ARGOCD
titre: Argo CD
niveau: 3
voir_aussi: [GITOPS, FLUXCD, AGENT]
docs:
  - titre: Documentation d'Argo CD
    url: https://argo-cd.readthedocs.io/en/stable/
defis:
  - affirmation: "Argo CD pousse les changements depuis la CI vers le cluster."
    reponse: faux
    explication: "Il tire depuis le cluster."
    phrase: "Activer `selfHeal` sans prévenir l'équipe : ses corrections manuelles disparaissent."
  - affirmation: "`OutOfSync` dans Argo CD signale un écart entre le dépôt et le cluster."
    reponse: vrai
    explication: "À synchroniser."
    phrase: "OutOfSync signale un écart."
---

## Définition

**Argo CD** est un contrôleur **GitOps** de la CNCF, installé dans Kubernetes. Il surveille un dépôt Git et **synchronise** le cluster pour qu'il lui ressemble. Son interface web montre l'état de chaque application : `Synced` ou `OutOfSync`.

## Analogie

Un régisseur qui compare la scène au plan de mise en scène et replace les décors.

## En pratique

```yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: boutique
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://exemple.fr/deploiements.git
    path: boutique/prod
    targetRevision: main
  destination:
    server: https://kubernetes.default.svc
    namespace: boutique
  syncPolicy:
    automated:
      selfHeal: true
```

## Pièges courants

- Activer `selfHeal` sans prévenir l'équipe : ses corrections manuelles disparaissent.
- Donner à Argo CD des droits d'administrateur sur tous les clusters.

## À retenir

- Argo CD synchronise le cluster depuis Git.
- OutOfSync signale un écart.
