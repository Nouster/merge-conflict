---
mot: "COMMENT"
titre: "Commentaire"
niveau: 1
voir_aussi: ["REVIEW", "THREAD"]
docs:
  - titre: "Documentation GitHub – Commentaire"
    url: https://docs.github.com/en/get-started/using-github/communicating-on-github
defis:
  - affirmation: "Un commentaire modifie le code."
    reponse: faux
    explication: "Il ne fait que discuter."
    phrase: "Commenter la personne plutôt que le code."
  - affirmation: "Le Markdown y est accepté."
    reponse: vrai
    explication: "Un bon commentaire explique et propose."
    phrase: "Un bon commentaire explique et propose."
---

## Définition

Un **commentaire** est un **message** posé sur un ticket, une pull request ou une ligne de code.

## Analogie

Une note collée en marge d'un document.

## En pratique

```bash
gh issue comment 12 --body "Reproduit"
gh pr comment 8 --body "Relu"
```

## Pièges courants

- Commenter la personne plutôt que le code.
- Laisser une remarque sans proposition.

## À retenir

- Un bon commentaire explique et propose.
- On peut viser une ligne précise.
