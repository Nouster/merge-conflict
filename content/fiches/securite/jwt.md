---
mot: JWT
titre: JWT
niveau: 3
voir_aussi: [CLAIM, REFRESH, OAUTH]
docs:
  - titre: RFC 7519 – JSON Web Token
    url: https://www.rfc-editor.org/rfc/rfc7519
  - titre: OWASP – JSON Web Token Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html
defis:
  - affirmation: "Le contenu d'un JWT est chiffré : personne ne peut le lire sans la clé."
    reponse: faux
    explication: "Il est seulement encodé en base64 ; la signature empêche de le modifier, pas de le lire."
    phrase: "Y mettre des données secrètes : le contenu est seulement encodé, n'importe qui peut le lire."
  - affirmation: "Un serveur doit refuser un JWT dont l'algorithme est « none »."
    reponse: vrai
    explication: "Sinon un attaquant fabrique un jeton sans signature."
    phrase: "Accepter l'algorithme `none` ou celui annoncé par le jeton : on impose l'algorithme côté serveur."
---

## Définition

Un **JWT** (JSON Web Token) est un jeton en trois parties encodées en base64 et séparées par des points : un **en-tête** (l'algorithme), un **contenu** (les claims) et une **signature**. Le serveur vérifie la signature pour s'assurer que personne n'a modifié le contenu, sans stocker de session.

## Analogie

Un ticket de concert avec un hologramme : tout le monde peut lire le nom et la place, mais personne ne peut les changer sans abîmer l'hologramme.

## En pratique

```json
{
  "entete": {"alg": "HS256", "typ": "JWT"},
  "contenu": {"sub": "42", "role": "editeur", "exp": 1767225600},
  "signature": "HMAC-SHA256(entete.contenu, secret du serveur)"
}
```

## Pièges courants

- Y mettre des données secrètes : le contenu est seulement encodé, n'importe qui peut le lire.
- Accepter l'algorithme `none` ou celui annoncé par le jeton : on impose l'algorithme côté serveur.
- Ne pas pouvoir le révoquer : un JWT reste valable jusqu'à `exp`, d'où une durée courte.

## À retenir

- En-tête, contenu, signature.
- Lisible par tous, modifiable par personne.
- Durée courte, algorithme imposé par le serveur.
