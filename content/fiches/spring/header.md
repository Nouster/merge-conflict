---
mot: HEADER
titre: En-tête HTTP
niveau: 2
voir_aussi: [CORPS, STATUT, CORS]
docs:
  - titre: MDN – HTTP headers
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers
defis:
  - affirmation: "Un en-tête fait partie du corps de la requête."
    reponse: faux
    explication: "Il vient avant le corps, séparé de lui."
    phrase: "Mettre des données métier dans l'en-tête : elles vont dans le corps."
  - affirmation: "`Authorization: Bearer …` est un en-tête qui porte un jeton."
    reponse: vrai
    explication: "C'est un usage courant."
    phrase: "`Nom: valeur`, avant le corps."
---

## Définition

Un **en-tête HTTP** est une **ligne `Nom: valeur`** qui accompagne une requête ou une réponse : type de contenu, jeton, langue. Il décrit le message, le corps le transporte.

## Analogie

L'enveloppe d'une lettre : adresse, tampon, mention « urgent » ; la lettre est à l'intérieur.

## En pratique

```http
POST /chats HTTP/1.1
Content-Type: application/json
Authorization: Bearer abc123
```

## Pièges courants

- Mettre des données métier dans l'en-tête : elles vont dans le corps.
- Oublier `Content-Type` : le serveur ne sait pas lire le corps.

## À retenir

- `Nom: valeur`, avant le corps.
- Il décrit le message, ne le transporte pas.
