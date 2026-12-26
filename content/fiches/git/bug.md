---
mot: "BUG"
titre: "Bug (label)"
niveau: 1
voir_aussi: ["ISSUE", "TITRE"]
docs:
  - titre: "Documentation GitHub – Bug (label)"
    url: https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels
defis:
  - affirmation: "Un bug est une demande de nouvelle fonctionnalité."
    reponse: faux
    explication: "C'est un comportement incorrect."
    phrase: "Signaler un bug sans dire comment le reproduire."
  - affirmation: "GitHub propose un label `bug` sur un nouveau dépôt."
    reponse: vrai
    explication: "Un bon signalement donne les étapes pour reproduire le bug."
    phrase: "Un bon signalement donne les étapes pour reproduire le bug."
---

## Définition

Un **bug** est un **comportement incorrect** du logiciel. Sur GitHub, `bug` est aussi un des labels créés d'office.

## Analogie

Une fuite sous l'évier : la maison tient, mais quelque chose ne marche pas comme prévu.

## En pratique

```bash
gh issue list --label bug
gh issue create --label bug --title "Panier vide"
```

## Pièges courants

- Signaler un bug sans dire comment le reproduire.
- Mélanger dans un même ticket un bug et une demande de nouveauté.

## À retenir

- Un bon signalement donne les étapes pour reproduire le bug.
- Le label `bug` aide à trier les tickets.
