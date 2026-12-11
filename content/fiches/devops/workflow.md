---
mot: WORKFLOW
titre: Workflow GitHub Actions
niveau: 1
voir_aussi: [PIPELINE, JOB, ETAPE, BADGE]
docs:
  - titre: Documentation GitHub Actions – Workflows
    url: https://docs.github.com/fr/actions/writing-workflows/about-workflows
defis:
  - affirmation: "Un workflow GitHub Actions se range dans `.github/workflows/`."
    reponse: vrai
    explication: "Un fichier YAML."
    phrase: "Un fichier YAML dans `.github/workflows/`."
  - affirmation: "Un seul workflow géant est plus robuste."
    reponse: faux
    explication: "Un échec bloque tout."
    phrase: "Tout mettre dans un seul workflow géant : un échec bloque tout."
---

## Définition

Un **workflow** est un fichier YAML rangé dans `.github/workflows/` qui décrit une **automatisation** : **quand** la lancer (un push, une pull request, chaque nuit) et **quels jobs** exécuter.

## Analogie

Le règlement affiché dans l'atelier : « à chaque livraison de pièces, contrôler, puis ranger ».

## En pratique

```yaml
name: CI
on: push                 # quand : à chaque push
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm test
```

## Pièges courants

- Une indentation fausse : le fichier est ignoré ou refusé.
- Tout mettre dans un seul workflow géant : un échec bloque tout.

## À retenir

- Un fichier YAML dans `.github/workflows/`.
- `on:` dit quand, `jobs:` dit quoi.
