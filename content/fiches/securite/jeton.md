---
mot: JETON
titre: Jeton
niveau: 1
voir_aussi: [SSO, HTTPS, ROLE]
docs:
  - titre: MDN – Authorization
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Headers/Authorization
defis:
  - affirmation: "Un jeton d'accès peut rester valable des mois sans risque."
    reponse: faux
    explication: "Un jeton volé suffit à se faire passer pour l'utilisateur : il doit expirer vite."
    phrase: "Donner au jeton une durée de vie de plusieurs mois : un jeton volé suffit à se faire passer pour l'utilisateur."
  - affirmation: "Un jeton doit circuler uniquement en HTTPS."
    reponse: vrai
    explication: "En HTTP simple, n'importe qui sur le réseau peut le lire."
    phrase: "L'envoyer en HTTP simple : n'importe qui sur le réseau peut le lire."
---

## Définition

Un **jeton** (token) est une **preuve d'identité temporaire** remise après la connexion. Le client l'envoie à chaque appel, souvent dans l'en-tête `Authorization`, au lieu de renvoyer son mot de passe.

## Analogie

Le bracelet d'un hôtel tout compris : montré au bar, il évite de redonner ton nom et ta carte à chaque verre.

## En pratique

```http
GET /commandes HTTP/1.1
Host: api.exemple.fr
Authorization: Bearer 7f3a91c2e4b8
```

## Pièges courants

- Donner au jeton une durée de vie de plusieurs mois : un jeton volé suffit à se faire passer pour l'utilisateur.
- L'envoyer en HTTP simple : n'importe qui sur le réseau peut le lire.

## À retenir

- Une preuve temporaire, envoyée à chaque appel.
- Courte durée de vie, et seulement en HTTPS.
