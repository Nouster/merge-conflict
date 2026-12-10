---
mot: SWAGGER
titre: Swagger
niveau: 2
voir_aussi: [OPENAPI, DOCUMENTATION, POSTMAN]
docs:
  - titre: Swagger – Documentation
    url: https://swagger.io/docs/
defis:
  - affirmation: "Swagger et OpenAPI sont deux formats concurrents."
    reponse: faux
    explication: "OpenAPI est le nouveau nom de la spécification Swagger."
    phrase: "OpenAPI est le nouveau nom de la spécification Swagger."
  - affirmation: "Swagger UI permet d'essayer une API depuis le navigateur."
    reponse: vrai
    explication: "Bouton « Try it out »."
    phrase: "Swagger UI permet d'essayer l'API depuis le navigateur."
---

## Définition

**Swagger** est le nom d'origine de la spécification devenue **OpenAPI** en 2016, et d'une famille d'outils. Le plus connu, **Swagger UI**, affiche un fichier OpenAPI sous forme de page web interactive où l'on peut **essayer** chaque adresse.

## Analogie

Le nom de jeune fille d'une spécification : on l'emploie encore par habitude.

## En pratique

```yaml
# Le fichier lu par Swagger UI
openapi: 3.1.0
info:
  title: API Livres
  version: 1.0.0
paths: {}
```

## Pièges courants

- Opposer Swagger et OpenAPI comme deux standards différents.
- Laisser Swagger UI ouvert en production sur une API interne.

## À retenir

- OpenAPI est le nouveau nom de la spécification Swagger.
- Swagger UI permet d'essayer l'API depuis le navigateur.
