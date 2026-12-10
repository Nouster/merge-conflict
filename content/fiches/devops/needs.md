---
mot: NEEDS
titre: needs (ordre des jobs)
niveau: 1
voir_aussi: [JOB, PIPELINE, WORKFLOW]
docs:
  - titre: GitHub Docs – Using jobs in a workflow
    url: https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/using-jobs-in-a-workflow
defis:
  - affirmation: "Sans `needs`, les jobs tournent dans l'ordre où ils sont écrits."
    reponse: faux
    explication: "Ils tournent en parallèle."
    phrase: "Sans `needs`, les jobs tournent en parallèle."
  - affirmation: "Si le job attendu échoue, celui qui l'attend est sauté."
    reponse: vrai
    explication: "On ne déploie pas un build cassé."
    phrase: "Si le job attendu échoue, celui qui l'attend est sauté."
---

## Définition

`needs:` dit qu'un job **attend** qu'un autre ait réussi. Sans cette clé, tous les jobs d'un workflow démarrent **en même temps**.

## Analogie

On ne pose pas le toit avant que les murs soient montés.

## En pratique

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - run: echo build
  deploy:
    needs: build          # attend la réussite de build
    runs-on: ubuntu-latest
    steps:
      - run: echo deploy
```

## Pièges courants

- Oublier `needs` : le déploiement part avant la fin des tests.
- Croire que `needs` copie les fichiers du job précédent : il faut un artefact.

## À retenir

- Sans `needs`, les jobs tournent en parallèle.
- Si le job attendu échoue, celui qui l'attend est sauté.
