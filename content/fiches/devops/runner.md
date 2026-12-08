---
mot: RUNNER
titre: Runner
niveau: 2
voir_aussi: [JOB, CACHE, PIPELINE]
docs:
  - titre: GitHub Docs – About GitHub-hosted runners
    url: https://docs.github.com/en/actions/using-github-hosted-runners/about-github-hosted-runners
defis:
  - affirmation: "Un runner hébergé est neuf à chaque job."
    reponse: vrai
    explication: "Il ne garde rien d'un job à l'autre."
    phrase: "Hébergé : neuf à chaque fois."
  - affirmation: "Un runner auto-hébergé sur un dépôt public est sans danger."
    reponse: faux
    explication: "N'importe qui peut y faire tourner du code."
    phrase: "Un runner auto-hébergé sur un dépôt public : n'importe qui peut y faire tourner du code."
---

## Définition

Un **runner** est la machine qui exécute les jobs d'une pipeline. GitHub fournit des runners **hébergés** (Ubuntu, Windows, macOS), neufs à chaque job. On peut aussi brancher ses propres machines (**auto-hébergés**), utiles pour du matériel spécifique ou un réseau interne.

## Analogie

Une voiture de location : on en prend une propre pour chaque trajet, sans se soucier de l'entretien. Ou on prend la sienne, qu'il faut entretenir soi-même.

## En pratique

```yaml
jobs:
  tests:
    strategy:
      matrix:
        os: [ubuntu-latest, windows-latest]
    runs-on: ${{ matrix.os }}           # un runner par système
    steps:
      - uses: actions/checkout@v4
      - run: mvn -B test
  gpu:
    runs-on: [self-hosted, gpu]         # une machine à nous, étiquetée
    steps:
      - run: nvidia-smi
```

## Pièges courants

- Supposer qu'un runner hébergé garde des fichiers d'un job à l'autre.
- Un runner auto-hébergé sur un dépôt public : n'importe qui peut y faire tourner du code.
- Des jobs qui dépendent d'outils installés à la main sur un runner.

## À retenir

- La machine qui exécute un job.
- Hébergé : neuf à chaque fois.
- Auto-hébergé : pratique, mais à sécuriser.
