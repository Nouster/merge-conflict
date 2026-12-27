---
mot: OPENAPI
titre: "OpenAPI"
niveau: 2
voir_aussi: ["DELETE", "MVC"]
docs:
  - titre: "Spring Boot – Testing"
    url: https://docs.spring.io/spring-boot/reference/testing/index.html
defis:
  - affirmation: "OpenAPI décrit les routes et les réponses d'une API REST."
    reponse: vrai
    explication: "C'est un contrat lisible par des outils."
    phrase: "La spécification se génère souvent depuis le code"
  - affirmation: "OpenAPI est un langage de programmation pour Spring."
    reponse: faux
    explication: "C'est un format de description, en JSON ou YAML."
    phrase: "OpenAPI est une bibliothèque Java"
---

## Définition

Spécification standard qui **décrit une API REST** : routes, paramètres et réponses, en JSON ou YAML. Des outils comme Swagger UI l'affichent.

## Analogie

Le mode d'emploi d'un appareil, rédigé pour être lu par des machines.

## En pratique

```yaml
openapi: 3.0.3
info:
  title: Clients # nom de l'API
  version: "1.0"
paths: {}
```

## Pièges courants

- OpenAPI est une bibliothèque Java
- OpenAPI remplace le code du contrôleur

## À retenir

- La spécification se génère souvent depuis le code
- Swagger UI affiche une spécification OpenAPI
