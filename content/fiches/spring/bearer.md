---
mot: BEARER
titre: "Bearer (jeton)"
niveau: 3
voir_aussi: ["SPI", "TRACEID"]
docs:
  - titre: "Spring Boot – Auto-configuration"
    url: https://docs.spring.io/spring-boot/reference/using/auto-configuration.html
defis:
  - affirmation: "Le schéma Bearer place le jeton dans l'en-tête Authorization."
    reponse: vrai
    explication: "Le jeton suit le mot Bearer."
    phrase: "Le jeton voyage dans l'en-tête Authorization"
  - affirmation: "Bearer désigne un cookie de session stocké par le serveur."
    reponse: faux
    explication: "Il désigne un jeton envoyé dans l'en-tête Authorization."
    phrase: "Mettre le jeton dans l'URL : il finit dans les journaux, sa place est l'en-tête `Authorization`."
---

## Définition

Schéma d'authentification HTTP où le client envoie un **jeton** dans l'en-tête `Authorization`, à chaque requête. Spring Security peut le valider côté serveur.

## Analogie

Un badge de visiteur qu'on montre à chaque porte.

## En pratique

```http
GET /clients HTTP/1.1
Host: api.exemple.com
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9
```

## Pièges courants

- Prendre `Bearer` pour un nom d'utilisateur : ce mot annonce le type de jeton.
- Mettre le jeton dans l'URL : il finit dans les journaux, sa place est l'en-tête `Authorization`.

## À retenir

- Le jeton voyage dans l'en-tête Authorization
- Il doit être envoyé à chaque requête protégée
