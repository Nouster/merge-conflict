---
mot: JWT
titre: "JWT"
niveau: 2
voir_aussi: [BEARER, HMAC]
docs:
  - titre: "jwt.io – Introduction aux JSON Web Tokens"
    url: https://jwt.io/introduction
defis:
  - affirmation: "Le contenu d'un JWT est chiffré et illisible sans la clé."
    reponse: faux
    explication: "Un JWT est signé, pas chiffré : son en-tête et sa charge utile sont lisibles par tous."
    phrase: "Mettre des secrets dans un JWT : le contenu est lisible par celui qui le détient."
  - affirmation: "Un JWT accepté sans vérification de sa signature est une faille grave."
    reponse: vrai
    explication: "N'importe qui peut alors fabriquer un jeton avec les droits qu'il veut."
    phrase: "Un JWT non signé (alg none) accepté par le serveur est une faille grave."
---

## Définition

Un **JWT** se compose de trois parties séparées par des points : en-tête, revendications et signature, les deux premières encodées en base64url.

## Analogie

Un badge d'accès signé par la sécurité : on peut le lire, mais pas le falsifier sans la signature.

## En pratique

```json
{"alg": "HS256", "typ": "JWT"}
```

## Pièges courants

- Un JWT non signé (alg none) accepté par le serveur est une faille grave.
- Mettre des secrets dans un JWT : le contenu est lisible par celui qui le détient.

## À retenir

- JWT = jeton signé, auto-porteur, lisible.
- Signé n'est pas chiffré.
