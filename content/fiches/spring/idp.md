---
mot: IDP
titre: "Fournisseur d'identité (IdP)"
niveau: 2
voir_aussi: ["OAUTH", "SCOPES"]
docs:
  - titre: "Spring Security – Reference"
    url: https://docs.spring.io/spring-security/reference/index.html
defis:
  - affirmation: "Un fournisseur d'identité authentifie l'utilisateur à la place de l'application."
    reponse: vrai
    explication: "L'application lui délègue le login."
    phrase: "L'IdP centralise l'authentification."
  - affirmation: "Un fournisseur d'identité stocke les pages HTML de l'application."
    reponse: faux
    explication: "Il gère l'identité des utilisateurs, pas le contenu des pages."
    phrase: "L'application ne vérifie plus le mot de passe elle-même dans ce cas."
---

## Définition

Service qui **authentifie** l'utilisateur et transmet son **identité** aux applications qui lui font confiance.

## Analogie

Comme la mairie qui délivre la carte d'identité, reconnue par tous les guichets.

## En pratique

```yaml
spring:
  security:
    oauth2:
      client:
        provider:
          keycloak:
            issuer-uri: https://idp.example.com/realms/app # fournisseur d'identité
```

## Pièges courants

- L'application ne vérifie plus le mot de passe elle-même dans ce cas.
- Le fournisseur doit être joignable pour que le login fonctionne.

## À retenir

- L'IdP centralise l'authentification.
- L'application reçoit une identité signée.
