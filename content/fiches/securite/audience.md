---
mot: AUDIENCE
titre: Audience d'un jeton
niveau: 2
voir_aussi: [JWT, ISSUER, CLAIM]
docs:
  - titre: RFC 7519 – JSON Web Token
    url: https://www.rfc-editor.org/rfc/rfc7519
defis:
  - affirmation: "Le champ aud indique qui a émis le jeton."
    reponse: faux
    explication: "C'est le rôle de iss."
    phrase: "Le champ aud désigne les destinataires du jeton."
  - affirmation: "Une API doit refuser un jeton dont l'audience ne la désigne pas."
    reponse: vrai
    explication: "Il a été émis pour un autre service."
    phrase: "L'API vérifie qu'elle figure dans aud."
---

## Définition

L'**audience** (claim `aud`) nomme le ou les services **à qui le jeton est destiné**. Elle empêche qu'un jeton valable pour une application soit rejoué contre une autre.

## Analogie

Un billet de concert valide, mais pour une autre salle : l'agent à l'entrée le refuse.

## En pratique

```json
{
  "iss": "https://auth.example.com",
  "sub": "user-42",
  "aud": "https://api.facturation.example.com",
  "exp": 1767225600
}
```

## Pièges courants

- Vérifier la signature et oublier l'audience.
- Utiliser la même audience pour toutes les API.

## À retenir

- Le champ aud désigne les destinataires du jeton.
- L'API vérifie qu'elle figure dans aud.
- aud : pour qui ; iss : par qui.
- Chaque API contrôle qu'elle est bien visée.
