---
mot: KID
titre: "kid (identifiant de clé)"
niveau: 3
voir_aussi: [JWT, ALG, SIGNATURE, ROTATION]
docs:
  - titre: "RFC 7515 – JSON Web Signature"
    url: https://www.rfc-editor.org/rfc/rfc7515
defis:
  - affirmation: "Le champ `kid` contient la clé secrète."
    reponse: faux
    explication: "Il ne contient qu'un identifiant de clé."
    phrase: "Le kid désigne la clé, il ne la contient pas."
  - affirmation: "Le `kid` aide à faire tourner les clés de signature."
    reponse: vrai
    explication: "Plusieurs clés peuvent coexister, chacune avec son identifiant."
    phrase: "Le kid dit quelle clé vérifie le jeton."
---

## Définition

Le **kid** (*key ID*) est un champ de l'en-tête d'un jeton signé qui **indique quelle clé** utiliser pour le vérifier. Il permet de changer de clé sans casser les jetons encore valides.

## Analogie

Le numéro gravé sur une clé d'hôtel : il dit quelle serrure elle concerne, pas comment la copier.

## En pratique

```json
{
  "header": { "alg": "RS256", "kid": "2024-01", "typ": "JWT" },
  "jwks": { "keys": [ { "kid": "2024-01", "kty": "RSA", "use": "sig" } ] }
}
```

## Pièges courants

- Utiliser `kid` directement dans un chemin de fichier ou une requête SQL : il vient du jeton, donc de l'utilisateur.
- Accepter une clé fournie par le jeton lui-même.

## À retenir

- Le kid désigne la clé, il ne la contient pas.
- Le kid dit quelle clé vérifie le jeton.
- kid = identifiant de la clé de signature.
