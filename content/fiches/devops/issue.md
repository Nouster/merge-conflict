---
mot: ISSUE
titre: "Issue"
niveau: 1
voir_aussi: [SILO, AGILE, KANBAN]
docs:
  - titre: "GitHub Docs – Issue"
    url: https://docs.github.com/en/issues
defis:
  - affirmation: "Une issue peut être fermée par la fusion d'une PR."
    reponse: vrai
    explication: "Elle décrit un bug ou un besoin et garde la discussion."
    phrase: "Ticket d'un dépôt."
  - affirmation: "Une issue contient le code à fusionner."
    reponse: faux
    explication: "Sans étapes pour reproduire, un bug traîne."
    phrase: "Une issue n'est pas une pull request : elle ne contient pas de code à fusionner."
---

## Définition

Une **issue** est un ticket attaché à un dépôt. Elle décrit un bug ou un besoin et garde la discussion.

## Analogie

La fiche accrochée au tableau de l'atelier.

## En pratique

```bash
gh issue create --title "Build cassé" --body "node 22"
```

## Pièges courants

- Une issue n'est pas une pull request : elle ne contient pas de code à fusionner.
- Sans étapes pour reproduire, un bug traîne.

## À retenir

- Ticket d'un dépôt.
- Fermable par un commit ou une PR.
