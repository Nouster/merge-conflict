---
mot: LABEL
titre: Label
niveau: 2
voir_aussi: [MILESTONE, MENTION, REVIEWER, TEMPLATE]
docs:
  - titre: GitHub – Gérer les labels
    url: https://docs.github.com/fr/issues/using-labels-and-milestones-to-track-work/managing-labels
defis:
  - affirmation: "Les labels ne servent qu'à décorer."
    reponse: faux
    explication: "Ils permettent de trier, filtrer et automatiser."
    phrase: "Créer trop de labels : personne ne sait lequel choisir."
  - affirmation: "Un label peut déclencher une automatisation."
    reponse: vrai
    explication: "Par exemple, ranger la PR dans un tableau ou la classer dans les notes de version."
    phrase: "Ils servent à retrouver."
---

## Définition

Un **label** est une **étiquette colorée** posée sur un ticket ou une PR : `bug`, `docs`, `urgent`. Il sert à **trier**, **filtrer** et parfois à **déclencher des automatisations**.

## Analogie

Les post-it de couleur sur un tableau de tâches.

## En pratique

```bash
gh pr edit 42 --add-label bug
gh pr list --label bug --state open
```

## Pièges courants

- Créer trop de labels : personne ne sait lequel choisir.
- Des noms ambigus (`stuff`, `misc`) : ils ne servent plus à filtrer.

## À retenir

- Quelques labels clairs.
- Ils servent à retrouver.
