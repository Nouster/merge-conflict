---
mot: GLUE
titre: "Glue Cucumber"
niveau: 3
voir_aussi: [GHERKIN, SCENARIO, STEP, GIVEN]
docs:
  - titre: "Cucumber – API Reference"
    url: https://cucumber.io/docs/cucumber/api/
defis:
  - affirmation: "Une étape hors des packages déclarés reste introuvable."
    reponse: vrai
    explication: "Cucumber ne la charge pas."
    phrase: "Placer les étapes hors des packages déclarés : elles restent introuvables."
  - affirmation: "Deux définitions pour une même phrase ne gênent pas Cucumber."
    reponse: faux
    explication: "Il signale une ambiguïté."
    phrase: "Écrire deux définitions qui correspondent à la même phrase, ce qui crée une ambiguïté."
---

## Définition

La glue est **le code qui relie les phrases Gherkin à des méthodes exécutables**. L'option du même nom indique à Cucumber dans quels packages le chercher.

## Analogie

Un interprète : il entend une phrase du métier et déclenche le geste correspondant.

## En pratique

```properties
# src/test/resources/junit-platform.properties
# package où chercher les définitions d'étapes
cucumber.glue=com.shop.steps
cucumber.plugin=pretty
```

## Pièges courants

- Placer les étapes hors des packages déclarés : elles restent introuvables.
- Écrire deux définitions qui correspondent à la même phrase, ce qui crée une ambiguïté.

## À retenir

- La glue relie le texte au code.
- Un package oublié donne des étapes indéfinies.
