---
mot: ALG
titre: "alg (algorithme du jeton)"
niveau: 3
voir_aussi: [JWT, KID, SIGNATURE, HMAC]
docs:
  - titre: "RFC 8725 – JWT Best Current Practices"
    url: https://www.rfc-editor.org/rfc/rfc8725
defis:
  - affirmation: "Le serveur peut suivre l'algorithme annoncé par le jeton."
    reponse: faux
    explication: "Le jeton vient du client : le serveur impose l'algorithme."
    phrase: "Le serveur choisit les algorithmes acceptés."
  - affirmation: "Un jeton avec `alg` à `none` n'est pas signé."
    reponse: vrai
    explication: "Il doit être refusé."
    phrase: "alg none signifie sans signature."
---

## Définition

**alg** est le champ d'en-tête d'un jeton signé qui **annonce l'algorithme de signature**. Comme il est écrit par celui qui envoie le jeton, le serveur doit **imposer sa propre liste** et refuser le reste.

## Analogie

Un visiteur qui choisit lui-même comment on contrôlera sa carte d'identité : mauvaise idée.

## En pratique

```json
{
  "alg": "RS256",
  "typ": "JWT"
}
```

## Pièges courants

- Accepter `none`.
- Laisser passer HS256 là où l'on attend RS256 : la clé publique sert alors de secret.

## À retenir

- Le serveur choisit les algorithmes acceptés.
- alg none signifie sans signature.
- alg est annoncé par le jeton, donc non fiable.
