---
mot: AUTOMATION
titre: "Automatisation"
niveau: 1
voir_aussi: [SCRIPT, TASK, BRANCH]
docs:
  - titre: "GitHub Docs – Automatisation"
    url: https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows
defis:
  - affirmation: "On automatise en priorité les tâches répétitives."
    reponse: vrai
    explication: "Elle les rend rapides et toujours identiques."
    phrase: "La machine répète sans oubli."
  - affirmation: "Automatiser un processus confus suffit à le corriger."
    reponse: faux
    explication: "Un script que personne ne maintient finit par mentir."
    phrase: "Automatiser un processus confus ne le répare pas : il faut d'abord le clarifier."
---

## Définition

L'**automatisation** confie à la machine les tâches répétitives. Elle les rend rapides et toujours identiques.

## Analogie

Un lave-vaisselle : le même programme à chaque fois.

## En pratique

```yaml
on: push              # aucun clic
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - run: npm test
```

## Pièges courants

- Automatiser un processus confus ne le répare pas : il faut d'abord le clarifier.
- Un script que personne ne maintient finit par mentir.

## À retenir

- La machine répète sans oubli.
- On automatise ce qui revient souvent.
