---
mot: AUDIENCE
titre: "Audience (claim aud)"
niveau: 2
voir_aussi: [CLAIM, GRANT]
docs:
  - titre: "RFC 7519 – JSON Web Token (JWT)"
    url: https://datatracker.ietf.org/doc/html/rfc7519
defis:
  - affirmation: "Un serveur doit vérifier que le jeton lui est bien destiné."
    reponse: vrai
    explication: "Le claim aud indique le destinataire ; un jeton destiné à un autre service doit être refusé."
    phrase: "Accepter un jeton sans vérifier son destinataire : un jeton émis pour un autre service peut passer."
  - affirmation: "L'audience et l'émetteur désignent la même chose dans un jeton."
    reponse: faux
    explication: "iss désigne l'émetteur, aud désigne le destinataire."
    phrase: "Confondre l'audience avec l'émetteur : iss désigne qui a émis le jeton, aud qui doit l'accepter."
---

## Définition

L'**audience** (claim `aud`) d'un jeton JWT désigne le ou les destinataires qui doivent l'accepter. Le serveur vérifie cette valeur avant de se fier au jeton.

## Analogie

Le nom du destinataire sur une enveloppe : le facteur honnête ne la remet pas à quelqu'un d'autre.

## En pratique

```json
{
  "sub": "42",
  "aud": "https://api.exemple.fr"
}
```

## Pièges courants

- Accepter un jeton sans vérifier son destinataire : un jeton émis pour un autre service peut passer.
- Confondre l'audience avec l'émetteur : iss désigne qui a émis le jeton, aud qui doit l'accepter.

## À retenir

- aud = qui doit accepter le jeton.
- Un serveur refuse un jeton qui ne lui est pas destiné.
