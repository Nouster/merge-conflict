---
mot: TRIGGER
titre: "Déclencheur"
niveau: 2
voir_aussi: [OUTPUT, RETRY, STEP]
docs:
  - titre: "GitHub Docs – Déclencheur"
    url: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
defis:
  - affirmation: "Un déclencheur peut être filtré par branche."
    reponse: vrai
    explication: "Un **déclencheur** est la règle qui lance une pipeline."
    phrase: "Lance la pipeline."
  - affirmation: "Une pipeline ne peut avoir qu'un déclencheur."
    reponse: faux
    explication: "Deux déclencheurs peuvent doubler le même travail."
    phrase: "Un déclencheur trop large lance des runs inutiles."
---

## Définition

Un **déclencheur** est la règle qui lance une pipeline.

## Analogie

La sonnette.

## En pratique

```yaml
on:
  push:
    branches: [main]
  schedule:
    - cron: "0 3 * * *"
```

## Pièges courants

- Un déclencheur trop large lance des runs inutiles.
- Deux déclencheurs peuvent doubler le même travail.

## À retenir

- Lance la pipeline.
- Avec des filtres.
