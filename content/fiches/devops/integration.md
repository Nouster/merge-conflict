---
mot: INTEGRATION
titre: Intégration continue
niveau: 1
voir_aussi: [PIPELINE, BUILD, JOB, LIVRAISON]
docs:
  - titre: Martin Fowler – Continuous Integration
    url: https://martinfowler.com/articles/continuousIntegration.html
defis:
  - affirmation: "Un build rouge est la priorité de toute l'équipe."
    reponse: vrai
    explication: "On ne laisse pas la branche cassée."
    phrase: "Build rouge = priorité de toute l'équipe."
  - affirmation: "Une CI sans tests vérifie que le code fonctionne."
    reponse: faux
    explication: "Elle vérifie seulement que ça compile."
    phrase: "Une CI sans tests : elle vérifie seulement que ça compile."
---

## Définition

L'**intégration continue** (CI) consiste à fusionner le travail de chacun dans la branche principale **plusieurs fois par jour**, chaque fusion étant vérifiée par un **build automatique avec les tests**. Les problèmes d'intégration sont détectés quand ils sont encore petits. Règle d'or : un build cassé se répare en priorité.

## Analogie

Ranger sa cuisine au fur et à mesure qu'on cuisine : à la fin du repas, il n'y a pas une montagne de vaisselle à affronter.

## En pratique

```yaml
name: CI
on: [push, pull_request]
jobs:
  verifier:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 21
          cache: maven
      - run: mvn -B verify       # compilation + tests à chaque push
```

## Pièges courants

- Des branches qui vivent des semaines : l'intégration devient un chantier.
- Laisser le build rouge pendant des jours.
- Une CI sans tests : elle vérifie seulement que ça compile.

## À retenir

- Intégrer souvent, en petits morceaux.
- Chaque intégration vérifiée automatiquement.
- Build rouge = priorité de toute l'équipe.
