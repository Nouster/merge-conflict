---
mot: IDTOKEN
titre: "ID token"
niveau: 3
voir_aussi: [OIDC, JWT, AUDIENCE, NONCE]
docs:
  - titre: "OpenID Connect Core 1.0"
    url: https://openid.net/specs/openid-connect-core-1_0.html
defis:
  - affirmation: "L'ID token sert à appeler les API."
    reponse: faux
    explication: "C'est le rôle du jeton d'accès."
    phrase: "L'ID token s'adresse à l'application cliente."
  - affirmation: "L'ID token est un JWT signé."
    reponse: vrai
    explication: "Il décrit la connexion de l'utilisateur."
    phrase: "L'ID token est un JWT d'identité."
---

## Définition

L'**ID token** est un **JWT délivré par OpenID Connect** qui dit à l'application **qui s'est connecté** (`sub`), par quel fournisseur (`iss`), pour qui (`aud`) et jusqu'à quand (`exp`).

## Analogie

Une carte de visite certifiée remise à l'application, pas un passe pour ouvrir les portes.

## En pratique

```json
{
  "iss": "https://auth.exemple.fr",
  "sub": "248289761001",
  "aud": "appli-agenda",
  "exp": 1767225600,
  "nonce": "n-0S6_WzA2Mj"
}
```

## Pièges courants

- Le lire sans vérifier sa signature.
- L'envoyer à une API comme jeton d'accès.

## À retenir

- L'ID token s'adresse à l'application cliente.
- L'ID token est un JWT d'identité.
- Qui s'est connecté.
