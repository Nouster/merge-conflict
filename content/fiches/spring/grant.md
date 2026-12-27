---
mot: GRANT
titre: "Grant type (OAuth2)"
niveau: 2
voir_aussi: ["SSO", "REALM"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Le flux client_credentials n'implique aucun utilisateur humain."
    reponse: vrai
    explication: "Seule l'application s'authentifie auprès du serveur d'autorisation."
    phrase: "Le type de flux dépend du client et de l'acteur."
  - affirmation: "Le flux authorization_code ne demande jamais de redirection."
    reponse: faux
    explication: "Il passe par une redirection vers le serveur d'autorisation."
    phrase: "client_credentials n'a pas d'utilisateur humain."
---

## Définition

Flux OAuth2 : la façon dont un client **obtient un jeton** d'accès, comme `authorization_code` ou `client_credentials`.

## Analogie

Comme le formulaire précis à remplir selon le type de demande à la mairie.

## En pratique

```yaml
spring:
  security:
    oauth2:
      client:
        registration:
          api: # enregistrement du client
            authorization-grant-type: client_credentials
```

## Pièges courants

- client_credentials n'a pas d'utilisateur humain.
- Un jeton n'est pas un mot de passe : il a une durée limitée.

## À retenir

- Le type de flux dépend du client et de l'acteur.
- authorization_code convient aux applis web avec utilisateur.
