---
mot: TOKEN
titre: Jeton
niveau: 2
voir_aussi: [HEADER, STATELESS, SESSION]
docs:
  - titre: Spring Security – OAuth2 Resource Server JWT
    url: https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html
defis:
  - affirmation: "Un jeton contient le mot de passe de l'utilisateur pour le vérifier à chaque appel."
    reponse: faux
    explication: "Il le remplace : il est émis après la connexion."
    phrase: "Stocker un jeton sans durée de vie : volé, il ouvre l'accès indéfiniment."
  - affirmation: "Un jeton est envoyé à chaque appel, dans l'en-tête `Authorization`."
    reponse: vrai
    explication: "Le serveur le vérifie sans garder d'état."
    phrase: "À la place du mot de passe, avec une expiration."
---

## Définition

Un **jeton** (token) est une **chaîne signée remise après connexion** : le client la renvoie à chaque appel, à la place du mot de passe. Un JWT en est la forme la plus répandue.

## Analogie

Un bracelet de festival : on le montre à chaque entrée, personne ne redemande le billet.

## En pratique

```http
GET /chats HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.e30.abc
```

## Pièges courants

- Stocker un jeton sans durée de vie : volé, il ouvre l'accès indéfiniment.
- Y mettre des données sensibles : un JWT se lit sans clé, il est seulement signé.

## À retenir

- À la place du mot de passe, avec une expiration.
- Signé, mais pas chiffré.
