---
mot: ARGOCD
titre: "Argo CD"
niveau: 2
voir_aussi: [SYNC, LEADTIME, SONARQUBE]
docs:
  - titre: "argo-cd.readthedocs.io – Argo CD"
    url: https://argo-cd.readthedocs.io/en/stable/
defis:
  - affirmation: "Argo CD compare le cluster à ce que décrit Git."
    reponse: vrai
    explication: "Il signale tout écart."
    phrase: "Déploiement GitOps."
  - affirmation: "Argo CD construit les images de l'application."
    reponse: faux
    explication: "Modifier le cluster à la main crée un écart qu'il signale ou efface."
    phrase: "Argo CD ne construit pas les images : il déploie ce que Git décrit."
---

## Définition

**Argo CD** applique à un cluster Kubernetes l'état décrit dans Git. Il signale tout écart.

## Analogie

Un gardien qui remet la salle comme sur le plan.

## En pratique

```yaml
spec:
  syncPolicy:
    automated: {}   # applique seul les changements de Git
```

## Pièges courants

- Argo CD ne construit pas les images : il déploie ce que Git décrit.
- Modifier le cluster à la main crée un écart qu'il signale ou efface.

## À retenir

- Déploiement GitOps.
- Git fait foi.
