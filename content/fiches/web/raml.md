---
mot: RAML
titre: Spécification RAML
niveau: 2
voir_aussi: [PACT, FORMAT]
docs:
  - titre: Documentation officielle
    url: https://raml.org/
defis:
  - reponse: vrai
    affirmation: "RAML décrit une API en YAML, avec ressources et méthodes."
    explication: "Il s'agit d'une description, qui ne fait pas d'appel."
    phrase: "RAML décrit une API en YAML, avec ressources et méthodes."
  - reponse: faux
    affirmation: "RAML est un outil qui appelle l'API pour la tester."
    explication: "RAML décrit l'API sans l'appeler."
    phrase: "RAML n'est pas un outil de test : il décrit l'API sans l'appeler."
---

## Définition

**RAML** (RESTful API Modeling Language) est un langage de description d'API écrit en YAML. Il décrit ressources, méthodes et réponses, et peut servir à générer de la documentation.

## Analogie

C'est un plan d'architecte pour une API : il montre les pièces avant de construire.

## En pratique

```yaml
#%RAML 1.0
title: Catalogue
/produits:
  get:
    description: Liste les produits
```

## Pièges courants

- RAML n'est pas un outil de test : il décrit l'API sans l'appeler.
- Un fichier RAML commence par son en-tête de version, sinon il n'est pas reconnu.

## À retenir

- RAML décrit une API en YAML, avec ressources et méthodes.
- OpenAPI est l'autre grand standard de description d'API.
