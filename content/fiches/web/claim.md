---
mot: CLAIM
titre: "Claim JWT"
niveau: 2
voir_aussi: [AUDIENCE, GRANT]
docs:
  - titre: "RFC 7519 – JSON Web Token (JWT)"
    url: https://datatracker.ietf.org/doc/html/rfc7519
defis:
  - affirmation: "Un jeton signé reste lisible : ses claims sont visibles de quiconque le détient."
    reponse: vrai
    explication: "La signature garantit l'intégrité du jeton, pas la confidentialité de son contenu."
    phrase: "Stocker un mot de passe dans un claim : le jeton est lisible par tous, il n'est que signé."
  - affirmation: "Un claim est fiable tant que le jeton existe, sans vérification de signature."
    reponse: faux
    explication: "Un claim n'est fiable que si la signature du jeton a été vérifiée."
    phrase: "Faire confiance à un claim sans vérifier la signature du jeton."
---

## Définition

Un **claim** est une information affirmée dans un jeton JWT, sous forme de paire nom-valeur. Les claims enregistrés, comme `sub`, `iss`, `exp` ou `aud`, ont un sens normalisé par la RFC 7519.

## Analogie

Les mentions écrites sur un badge : elles décrivent le porteur, mais ne valent que si le badge est authentique.

## En pratique

```json
{
  "sub": "42",
  "iss": "https://auth.exemple.fr",
  "exp": 1893456000
}
```

## Pièges courants

- Faire confiance à un claim sans vérifier la signature du jeton.
- Stocker un mot de passe dans un claim : le jeton est lisible par tous, il n'est que signé.

## À retenir

- Un claim est une affirmation contenue dans le jeton.
- Vérifier la signature avant de lire les claims.
