---
mot: CONTRACT
titre: "Contrat d'API"
niveau: 2
voir_aussi: [OPENAPI, WSDL]
docs:
  - titre: "MDN – Glossaire : API"
    url: https://developer.mozilla.org/en-US/docs/Glossary/API
defis:
  - affirmation: "Changer une réponse sans mettre à jour le contrat peut casser les clients."
    reponse: vrai
    explication: "Les clients se fient au contrat ; un écart les surprend sans prévenir."
    phrase: "Changer une réponse sans mettre à jour le contrat : les clients se cassent sans prévenir."
  - affirmation: "Le contrat est un simple document décoratif, sans valeur pour les tests."
    reponse: faux
    explication: "Un contrat sert de référence aux clients et aux tests automatiques."
    phrase: "Documenter le contrat après coup : il dérive du code et ne protège plus personne."
---

## Définition

Un **contrat d'API** est l'accord formel entre client et serveur : routes, paramètres, formats et réponses attendues. Écrit dans un format lisible par des outils, comme OpenAPI ou WSDL, il sert de référence aux clients et aux tests.

## Analogie

Le cahier des charges d'un chantier : chacun sait ce qui doit être livré avant de commencer.

## En pratique

```yaml
openapi: 3.0.3
info: {title: API Articles, version: 1.0.0}
paths:
  /articles:
    get: {description: Liste des articles}
```

## Pièges courants

- Documenter le contrat après coup : il dérive du code et ne protège plus personne.
- Changer une réponse sans mettre à jour le contrat : les clients se cassent sans prévenir.

## À retenir

- Le contrat est la référence partagée entre client et serveur.
- Il doit évoluer en même temps que l'API.
