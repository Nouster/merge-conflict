---
mot: SSO
titre: "SSO (authentification unique)"
niveau: 2
voir_aussi: ["GRANT", "REALM"]
docs:
  - titre: "Spring Framework – Web on Servlet Stack"
    url: https://docs.spring.io/spring-framework/reference/web/webmvc.html
defis:
  - affirmation: "Avec l'authentification unique, un seul login ouvre plusieurs applications."
    reponse: vrai
    explication: "Les applications font confiance au même fournisseur d'identité."
    phrase: "Le fournisseur d'identité centralise le login."
  - affirmation: "Le SSO supprime la nécessité de tout contrôle d'accès."
    reponse: faux
    explication: "Chaque application doit encore vérifier les droits."
    phrase: "Le SSO ne supprime pas le contrôle des droits dans chaque application."
---

## Définition

Mécanisme où **un seul** login auprès d'un fournisseur d'identité ouvre l'accès à **plusieurs** applications.

## Analogie

Comme un pass de parc qui ouvre toutes les attractions.

## En pratique

```yaml
spring:
  security:
    oauth2:
      client:
        registration:
          keycloak: # fournisseur d'identité commun
            client-id: app-web
```

## Pièges courants

- Le SSO ne supprime pas le contrôle des droits dans chaque application.
- Chaque application garde sa propre session.

## À retenir

- Le fournisseur d'identité centralise le login.
- OIDC est un protocole courant pour le SSO.
