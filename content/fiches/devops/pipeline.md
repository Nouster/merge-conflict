---
mot: PIPELINE
titre: Pipeline CI/CD
niveau: 1
voir_aussi: [JOB, ETAPE, BUILD, DEPLOIEMENT]
docs:
  - titre: GitHub Docs – GitHub Actions
    url: https://docs.github.com/en/actions
  - titre: Martin Fowler – Continuous Integration
    url: https://martinfowler.com/articles/continuousIntegration.html
defis:
  - affirmation: "Une pipeline se décrit dans un fichier versionné."
    reponse: vrai
    explication: "Pas à la main dans une interface."
    phrase: "Décrite dans un fichier versionné."
  - affirmation: "On peut fusionner quand la pipeline est rouge si on est pressé."
    reponse: faux
    explication: "Elle doit rester au vert sur la branche principale."
    phrase: "Ignorer une pipeline rouge et fusionner quand même."
---

## Définition

Une **pipeline** enchaîne automatiquement les étapes qui mènent du commit à la production : vérifications, tests, build, publication de l'artefact, déploiement. Elle se décrit dans un fichier versionné avec le code (`.github/workflows/*.yml` pour GitHub Actions). Si une étape échoue, la suite s'arrête.

## Analogie

Une chaîne de montage : chaque poste fait sa vérification, et une pièce défectueuse est retirée avant d'arriver au client.

## En pratique

```yaml
name: CI
on:
  push:
    branches: [main, develop]
  pull_request:
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 21
      - run: mvn -B verify
```

## Pièges courants

- Une pipeline si lente que personne n'attend son résultat.
- Ignorer une pipeline rouge et fusionner quand même.
- Configurer la pipeline à la main dans une interface plutôt que dans un fichier versionné.

## À retenir

- Du commit à la production, automatiquement.
- Décrite dans un fichier versionné.
- Rapide, et toujours au vert sur la branche principale.
