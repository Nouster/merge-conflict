---
mot: OAUTH
titre: "OAuth2"
niveau: 2
voir_aussi: ["IDP", "SCOPES"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "OAuth2 permet d'accéder à une ressource sans recevoir le mot de passe."
    reponse: vrai
    explication: "L'application reçoit un jeton délivré par le serveur d'autorisation."
    phrase: "Le mot de passe reste chez le fournisseur."
  - affirmation: "OAuth2 transmet le mot de passe de l'utilisateur à l'application."
    reponse: faux
    explication: "Le protocole justement évite cela."
    phrase: "OAuth2 autorise, il ne dit pas qui est l'utilisateur : c'est le rôle d'OIDC."
---

## Définition

Protocole d'**autorisation** : l'application obtient un **jeton d'accès** auprès d'un serveur, sans jamais recevoir le mot de passe de l'utilisateur.

## Analogie

Comme un voiturier qui reçoit une clé limitée, sans jamais avoir le double de la clé principale.

## En pratique

```properties
spring.security.oauth2.client.registration.github.client-id=abc123 # identifiant de l'application
```

## Pièges courants

- OAuth2 autorise, il ne dit pas qui est l'utilisateur : c'est le rôle d'OIDC.
- Le jeton d'accès n'est pas un identifiant d'utilisateur.

## À retenir

- Le mot de passe reste chez le fournisseur.
- Le jeton a une portée et une durée limitées.
