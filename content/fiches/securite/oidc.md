---
mot: OIDC
titre: "OIDC (OpenID Connect)"
niveau: 3
voir_aussi: [OAUTH, IDTOKEN, SAML, SSO]
docs:
  - titre: "OpenID Connect Core 1.0"
    url: https://openid.net/specs/openid-connect-core-1_0.html
defis:
  - affirmation: "OIDC et OAuth 2.0 font exactement la même chose."
    reponse: faux
    explication: "OIDC ajoute l'identité."
    phrase: "OIDC ajoute l'authentification à OAuth."
  - affirmation: "OIDC fournit un ID token."
    reponse: vrai
    explication: "Il décrit l'utilisateur connecté."
    phrase: "OIDC délivre un ID token."
---

## Définition

**OIDC** (*OpenID Connect*) est une **couche d'identité au-dessus d'OAuth 2.0**. OAuth délègue un accès ; OIDC **dit qui s'est connecté**, grâce à un **ID token**.

## Analogie

OAuth donne un badge d'accès ; OIDC ajoute la carte d'identité.

## En pratique

```http
GET /authorize?response_type=code&client_id=appli&scope=openid+email&state=a1&nonce=b2 HTTP/1.1
Host: auth.exemple.fr
```

## Pièges courants

- Utiliser un jeton d'accès comme preuve d'identité.
- Ne pas vérifier émetteur, audience et nonce.

## À retenir

- OIDC ajoute l'authentification à OAuth.
- OIDC délivre un ID token.
- OIDC = OAuth + identité.
