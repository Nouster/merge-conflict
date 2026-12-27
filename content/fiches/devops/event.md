---
mot: EVENT
titre: "Événement"
niveau: 1
voir_aussi: [INPUT, PASS, SCRIPT]
docs:
  - titre: "GitHub Docs – Événement"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
defis:
  - affirmation: "Les déclencheurs d'un workflow sont déclarés sous `on`."
    reponse: vrai
    explication: "Il est décrit sous `on:`."
    phrase: "Il déclenche le workflow."
  - affirmation: "Un workflow ne peut réagir qu'à un seul événement."
    reponse: faux
    explication: "Un filtre trop large lance des runs inutiles."
    phrase: "Un push et une pull request sont deux événements : les deux peuvent lancer le même job en double."
---

## Définition

Un **événement** est ce qui déclenche un workflow : push, pull request, horaire. Il est décrit sous `on:`.

## Analogie

La sonnette qui fait ouvrir la porte.

## En pratique

```yaml
on:
  pull_request:          # événement
    branches: [develop]
```

## Pièges courants

- Un push et une pull request sont deux événements : les deux peuvent lancer le même job en double.
- Un filtre trop large lance des runs inutiles.

## À retenir

- Il déclenche le workflow.
- Déclaré sous `on:`.
