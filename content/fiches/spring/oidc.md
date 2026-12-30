---
mot: OIDC
titre: "OpenID Connect (OIDC)"
niveau: 2
voir_aussi: ["BASIC", "PERSISTENCE"]
docs:
  - titre: "Spring Data JPA – Reference"
    url: https://docs.spring.io/spring-data/jpa/reference/index.html
defis:
  - affirmation: "Le scope openid demande un id_token décrivant l'utilisateur."
    reponse: vrai
    explication: "OIDC ajoute cette couche d'identité à OAuth2."
    phrase: "OIDC ajoute l'identité à OAuth2."
  - affirmation: "OAuth2 seul fournit une carte d'identité de l'utilisateur."
    reponse: faux
    explication: "Cette couche identité vient d'OIDC, pas d'OAuth2 seul."
    phrase: "OAuth2 seul ne dit pas qui est l'utilisateur."
---

## Définition

Couche d'**identité** au-dessus d'OAuth2 : elle délivre un **id_token** qui décrit l'utilisateur connecté.

## Analogie

Comme une carte d'identité ajoutée à un simple ticket d'entrée, qui dit qui vous êtes.

## En pratique

```yaml
spring:
  security:
    oauth2:
      client:
        registration:
          google:
            scope: openid,profile # demande l'identité
```

## Pièges courants

- OAuth2 seul ne dit pas qui est l'utilisateur.
- L'id_token est signé et doit être vérifié.

## À retenir

- OIDC ajoute l'identité à OAuth2.
- Le scope openid déclenche la délivrance de l'id_token.
