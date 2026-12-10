---
mot: RUNSON
titre: runs-on
niveau: 1
voir_aussi: [JOB, UBUNTU, RUNNER]
docs:
  - titre: GitHub Docs – Choosing the runner for a job
    url: https://docs.github.com/en/actions/writing-workflows/choosing-where-your-workflow-runs/choosing-the-runner-for-a-job
defis:
  - affirmation: "Deux jobs avec le même `runs-on` partagent la même machine."
    reponse: faux
    explication: "Chaque job reçoit une machine neuve."
    phrase: "Chaque job reçoit une machine neuve."
  - affirmation: "`runs-on` est obligatoire dans chaque job."
    reponse: vrai
    explication: "Sans lui, GitHub ne sait pas où lancer le job."
    phrase: "`runs-on` est obligatoire dans chaque job."
---

## Définition

`runs-on` choisit **la machine** qui exécute un job : `ubuntu-latest`, `windows-latest` ou `macos-latest` pour les machines fournies par GitHub, ou des étiquettes pour ses propres machines.

## Analogie

Choisir la salle où se déroule un cours : chaque cours a la sienne.

## En pratique

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - run: uname -a      # affiche « Linux … »
```

## Pièges courants

- Croire qu'un fichier créé dans un job sera encore là dans le suivant.
- Choisir Windows ou macOS sans raison : ces machines sont plus lentes et plus chères.

## À retenir

- `runs-on` est obligatoire dans chaque job.
- Chaque job reçoit une machine neuve.
