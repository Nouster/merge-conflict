---
mot: DECLENCHEUR
titre: Déclencheur (on:)
niveau: 1
voir_aussi: [WORKFLOW, SCHEDULE, PIPELINE]
docs:
  - titre: GitHub Docs – Events that trigger workflows
    url: https://docs.github.com/en/actions/writing-workflows/choosing-when-your-workflow-runs/events-that-trigger-workflows
defis:
  - affirmation: "Un workflow ne peut réagir qu'à un seul événement."
    reponse: faux
    explication: "La clé `on:` peut en lister plusieurs."
    phrase: "La clé `on:` peut écouter plusieurs événements à la fois."
  - affirmation: "Un filtre `branches:` évite de lancer la CI pour toutes les branches."
    reponse: vrai
    explication: "On limite le déclencheur à `main`, par exemple."
    phrase: "Un filtre `branches:` évite de lancer la CI pour toutes les branches."
---

## Définition

Le **déclencheur** est la clé `on:` d'un workflow : il dit **quand** le lancer. Ce peut être un `push`, une `pull_request`, un horaire (`schedule`) ou un bouton manuel (`workflow_dispatch`).

## Analogie

La sonnette d'une porte : rien ne se passe tant que personne n'appuie dessus.

## En pratique

```yaml
on:
  push:
    branches: [main]
  pull_request:
  workflow_dispatch:
```

## Pièges courants

- Oublier `pull_request` : les PR ne sont alors pas vérifiées avant la fusion.
- Lancer la CI sur toutes les branches, même celles qui ne servent à rien.

## À retenir

- Un filtre `branches:` évite de lancer la CI pour toutes les branches.
- La clé `on:` peut écouter plusieurs événements à la fois.
