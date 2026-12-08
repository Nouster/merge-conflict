---
mot: JOB
titre: Job
niveau: 1
voir_aussi: [PIPELINE, ETAPE, RUNNER]
docs:
  - titre: GitHub Docs – GitHub Actions
    url: https://docs.github.com/en/actions
defis:
  - affirmation: "Deux jobs d'une pipeline partagent leurs fichiers."
    reponse: faux
    explication: "Chacun a sa machine : il faut des artefacts."
    phrase: "Supposer que deux jobs partagent leurs fichiers : chacun a sa machine, il faut des artefacts."
  - affirmation: "Les jobs tournent en parallèle par défaut."
    reponse: vrai
    explication: "On les ordonne avec `needs`."
    phrase: "Parallèles par défaut, ordonnés avec `needs`."
---

## Définition

Un **job** est un ensemble d'étapes qui s'exécutent sur **une même machine** (un runner). Une pipeline contient plusieurs jobs : par défaut ils tournent **en parallèle** ; avec `needs`, un job attend la réussite d'un autre. Chaque job démarre sur une machine propre.

## Analogie

Les équipes d'un chantier : les électriciens et les plombiers travaillent en même temps, mais les peintres attendent que les deux aient fini.

## En pratique

```yaml
jobs:
  tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: mvn -B test
  qualite:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: mvn -B checkstyle:check
  publier:
    needs: [tests, qualite]        # attend les deux jobs
    runs-on: ubuntu-latest
    steps:
      - run: echo "publication"
```

## Pièges courants

- Supposer que deux jobs partagent leurs fichiers : chacun a sa machine, il faut des artefacts.
- Tout mettre dans un seul job séquentiel : la pipeline est plus lente.
- Oublier `needs` et déployer avant la fin des tests.

## À retenir

- Des étapes sur une même machine.
- Parallèles par défaut, ordonnés avec `needs`.
- Pas de fichiers partagés sans artefact.
