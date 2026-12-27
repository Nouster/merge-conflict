---
mot: SYNC
titre: Synchronisation Argo CD
niveau: 3
voir_aussi: [ARGOCD, AUTOMERGE]
docs:
  - titre: "Argo CD – Options de synchronisation"
    url: https://argo-cd.readthedocs.io/en/stable/user-guide/sync-options/
defis:
  - affirmation: "Une synchronisation supprime toujours les ressources retirées du dépôt."
    reponse: faux
    explication: "Il faut activer le `prune`."
    phrase: "Sans `prune`, les orphelins restent."
  - affirmation: "Argo CD peut synchroniser automatiquement."
    reponse: vrai
    explication: "La politique `automated` le permet."
    phrase: "La synchro peut être manuelle ou automatique."
---

## Définition

La **sync** est l'action d'Argo CD qui **aligne le cluster sur le dépôt Git** en appliquant les manifestes.

## Analogie

Mettre à jour l'affichage d'une vitrine pour qu'il suive le catalogue.

## En pratique

```bash
argocd app get mon-app            # OutOfSync
argocd app sync mon-app           # aligner
argocd app sync mon-app --prune   # supprimer les orphelins
```

## Pièges courants

- Croire que la synchro automatique supprime par défaut.
- Confondre `Synced` avec une application en bonne santé.

## À retenir

- Sans `prune`, les orphelins restent.
- La synchro peut être manuelle ou automatique.
