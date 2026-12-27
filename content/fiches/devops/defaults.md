---
mot: DEFAULTS
titre: "Clé defaults"
niveau: 3
voir_aussi: [CRON, LABEL, "NULL"]
docs:
  - titre: "GitHub Docs – Clé defaults"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
defis:
  - affirmation: "`defaults.run` vaut pour les étapes `run`."
    reponse: vrai
    explication: "La clé **defaults** fixe des réglages communs à toutes les étapes d'un job ou d'un workflow."
    phrase: "Réglages communs."
  - affirmation: "`defaults.run` change aussi les étapes `uses`."
    reponse: faux
    explication: "Un réglage local la remplace."
    phrase: "Elle ne s'applique pas aux étapes `uses` : seulement aux `run`."
---

## Définition

La clé **defaults** fixe des réglages communs à toutes les étapes d'un job ou d'un workflow.

## Analogie

La règle affichée pour tout l'atelier.

## En pratique

```yaml
defaults:
  run:
    shell: bash
    working-directory: api
```

## Pièges courants

- Elle ne s'applique pas aux étapes `uses` : seulement aux `run`.
- Un réglage local la remplace.

## À retenir

- Réglages communs.
- Pour les `run`.
