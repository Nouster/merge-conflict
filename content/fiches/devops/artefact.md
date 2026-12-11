---
mot: ARTEFACT
titre: Artefact
niveau: 2
voir_aussi: [BUILD, IMAGE, MAVEN, RELEASE]
docs:
  - titre: GitHub Docs – Storing workflow data as artifacts
    url: https://docs.github.com/en/actions/using-workflows/storing-workflow-data-as-artifacts
defis:
  - affirmation: "Un artefact se construit une fois puis se déploie partout."
    reponse: vrai
    explication: "On ne reconstruit pas par environnement."
    phrase: "Construit une fois, déployé partout."
  - affirmation: "On reconstruit l'artefact pour chaque environnement."
    reponse: faux
    explication: "On ne testerait pas ce qu'on déploie."
    phrase: "Reconstruire pour chaque environnement."
---

## Définition

Un **artefact** est un fichier produit par le build : un `.jar`, une image Docker, un site statique, un rapport de tests. Principe clé : **construire une seule fois**, puis promouvoir **le même artefact** d'environnement en environnement. Ce qui part en production est exactement ce qui a été testé.

## Analogie

Une pièce usinée avec son numéro de série : c'est cette pièce-là, contrôlée, qui est montée sur l'avion, pas une copie refabriquée.

## En pratique

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: mvn -B package
      - uses: actions/upload-artifact@v4
        with:
          name: app
          path: target/app.jar
  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4     # le même jar, pas un nouveau build
        with:
          name: app
```

## Pièges courants

- Reconstruire pour chaque environnement.
- Garder les artefacts indéfiniment : le stockage coûte.
- Ne pas savoir de quel commit vient un artefact (pas de version ni d'empreinte).

## À retenir

- Le produit du build.
- Construit une fois, déployé partout.
- Traçable jusqu'à son commit.
