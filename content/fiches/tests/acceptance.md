---
mot: ACCEPTANCE
titre: Test d'acceptation
niveau: 2
voir_aussi: [GHERKIN, SPEC, UNIT]
docs:
  - titre: "Cucumber – BDD"
    url: https://cucumber.io/docs/bdd/
defis:
  - affirmation: "Les critères d'acceptation se fixent avant de coder."
    reponse: vrai
    explication: "Ils disent ce qu'on attend."
    phrase: "Les critères se fixent avec le client, avant de coder."
  - affirmation: "Un test d'acceptation vérifie le détail de l'implémentation."
    reponse: faux
    explication: "Il vérifie le besoin."
    phrase: "On vérifie un besoin, pas une implémentation."
---

## Définition

Un **test d'acceptation** vérifie qu'une fonctionnalité **répond au besoin métier**, selon des critères fixés avec le client. Il décrit un résultat observable, pas le détail du code.

## Analogie

La visite d'un appartement avant la remise des clés : on vérifie ce qui était promis.

## En pratique

```text
# Critère rédigé avec le client, au format Gherkin
Feature: Livraison offerte
  Scenario: Panier au-dessus du seuil
    Given un panier de 60 euros
    When le client valide sa commande
    Then les frais de livraison sont de 0 euro   # résultat métier observable
```

## Pièges courants

- Écrire les critères après le développement, pour coller au code.
- Confondre avec le test unitaire, qui vérifie une petite partie isolée du code.

## À retenir

- Les critères se fixent avec le client, avant de coder.
- On vérifie un besoin, pas une implémentation.
