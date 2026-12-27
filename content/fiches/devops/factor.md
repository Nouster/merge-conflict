---
mot: FACTOR
titre: "Les douze facteurs"
niveau: 3
voir_aussi: [STDERR, EPHEMERAL, PROFILE]
docs:
  - titre: "12factor.net – Les douze facteurs"
    url: https://12factor.net/
defis:
  - affirmation: "La configuration est l'un des douze facteurs."
    reponse: vrai
    explication: "Un **facteur** est l'une des douze règles d'une méthode pour applications déployables dans le cloud."
    phrase: "Douze règles."
  - affirmation: "Les douze facteurs sont une loi sans exception."
    reponse: faux
    explication: "Ignorer la règle des logs complique la collecte."
    phrase: "Ce n'est pas une loi : chaque règle se discute selon le contexte."
---

## Définition

Un **facteur** est l'une des douze règles d'une méthode pour applications déployables dans le cloud.

## Analogie

Les articles d'un règlement.

## En pratique

```text
III. Config : la configuration vit dans l'environnement
```

## Pièges courants

- Ce n'est pas une loi : chaque règle se discute selon le contexte.
- Ignorer la règle des logs complique la collecte.

## À retenir

- Douze règles.
- Pour le cloud.
