---
mot: SYMPTOM
titre: "Symptôme d'un bug"
niveau: 1
voir_aussi: [CAUSE, DEBUG, DEFECT, FAILURE]
docs:
  - titre: "Playwright – Debugging"
    url: https://playwright.dev/docs/debug
defis:
  - affirmation: "Le symptôme est ce qu'on observe."
    reponse: vrai
    explication: "La cause, elle, se cherche."
    phrase: "Le symptôme se voit, la cause se cherche."
  - affirmation: "Masquer le symptôme suffit à corriger un bug."
    reponse: faux
    explication: "La cause reste là."
    phrase: "Corriger le symptôme (forcer l'affichage) sans chercher la cause."
---

## Définition

Un symptôme est **ce qu'on observe** quand quelque chose va mal : un total faux, une page blanche. Ce n'est pas l'origine du problème, mais le point de départ de l'enquête.

## Analogie

La fièvre signale une maladie, sans dire laquelle.

## En pratique

```text
Symptôme : le panier affiche 0 €.
Cause    : le prix n'est pas lu depuis la base.
Remède   : corriger la lecture, puis ajouter un test.
```

## Pièges courants

- Corriger le symptôme (forcer l'affichage) sans chercher la cause.
- Signaler un bug sans décrire ce qu'on a observé.

## À retenir

- Le symptôme se voit, la cause se cherche.
- On reproduit le symptôme avant de corriger.
