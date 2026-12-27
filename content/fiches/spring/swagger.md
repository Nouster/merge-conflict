---
mot: SWAGGER
titre: "Swagger UI"
niveau: 3
voir_aussi: ["HIERARCHY", "LOGGERS"]
docs:
  - titre: "Spring Boot – Actuator"
    url: https://docs.spring.io/spring-boot/reference/actuator/index.html
defis:
  - affirmation: "Swagger UI permet de tester les endpoints depuis le navigateur."
    reponse: vrai
    explication: "Elle envoie de vraies requêtes à l'API."
    phrase: "Swagger UI affiche la spécification"
  - affirmation: "Swagger UI est le format de la spécification OpenAPI."
    reponse: faux
    explication: "OpenAPI est le format, Swagger UI l'affiche."
    phrase: "Swagger UI est le format de l'API"
---

## Définition

Interface web qui **affiche et teste** une API décrite en OpenAPI. Avec springdoc, elle est servie automatiquement par l'application.

## Analogie

Une vitrine de magasin où l'on essaie les produits avant d'acheter.

## En pratique

```properties
# chemin de l'interface Swagger UI
springdoc.swagger-ui.path=/docs
```

## Pièges courants

- Swagger UI est le format de l'API
- Swagger UI remplace le code du contrôleur

## À retenir

- Swagger UI affiche la spécification
- springdoc la génère à partir du code
