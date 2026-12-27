---
mot: SYNC
titre: "Synchronisation GitOps"
niveau: 2
voir_aussi: [AUDIT, SBOM, ATTEST]
docs:
  - titre: "argo-cd.readthedocs.io – Synchronisation GitOps"
    url: https://argo-cd.readthedocs.io/en/stable/
defis:
  - affirmation: "La synchronisation aligne le cluster sur Git."
    reponse: vrai
    explication: "La **synchronisation** aligne le cluster sur ce que Git décrit."
    phrase: "Aligne sur Git."
  - affirmation: "Une erreur dans Git n'atteint jamais le cluster."
    reponse: faux
    explication: "Une synchro automatique propage aussi les erreurs de Git."
    phrase: "Un écart signalé n'est pas toujours corrigé seul."
---

## Définition

La **synchronisation** aligne le cluster sur ce que Git décrit.

## Analogie

Remettre l'horloge à l'heure officielle.

## En pratique

```bash
argocd app sync shop
```

## Pièges courants

- Un écart signalé n'est pas toujours corrigé seul.
- Une synchro automatique propage aussi les erreurs de Git.

## À retenir

- Aligne sur Git.
- Automatique ou manuelle.
