---
mot: "OPEN"
titre: "État ouvert"
niveau: 1
voir_aussi: ["CLOSED", "ISSUE"]
docs:
  - titre: "Documentation GitLab – État ouvert"
    url: https://docs.gitlab.com/user/project/issues/managing_issues/
defis:
  - affirmation: "Un ticket ouvert est déjà résolu."
    reponse: faux
    explication: "Il est encore en cours."
    phrase: "Laisser des tickets ouverts des années sans les trier."
  - affirmation: "`gh issue list` montre les ouverts par défaut."
    reponse: vrai
    explication: "Open : pas encore terminé."
    phrase: "Open : pas encore terminé."
---

## Définition

**Open** est l'état d'un ticket ou d'une demande **encore en cours**.

## Analogie

Un dossier encore posé sur le bureau.

## En pratique

```bash
gh issue list --state open
gh pr list
```

## Pièges courants

- Laisser des tickets ouverts des années sans les trier.
- Confondre ouvert et en cours de travail.

## À retenir

- Open : pas encore terminé.
- Un ticket ouvert peut être assigné.
