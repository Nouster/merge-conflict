---
mot: REALM
titre: "Realm (zone protégée)"
niveau: 2
voir_aussi: [BASIC, GRANT]
docs:
  - titre: "MDN – En-tête WWW-Authenticate"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/WWW-Authenticate
defis:
  - affirmation: "Le realm peut être vu par l'utilisateur dans la fenêtre de connexion."
    reponse: vrai
    explication: "Le navigateur affiche le realm pour indiquer la zone à laquelle il donne accès."
    phrase: "Utiliser un realm secret : il est affiché à tous les utilisateurs de la fenêtre de connexion."
  - affirmation: "Le realm identifie l'utilisateur connecté."
    reponse: faux
    explication: "Le realm nomme une zone protégée, il ne désigne aucun utilisateur."
    phrase: "Croire que le realm identifie l'utilisateur : il décrit seulement la zone protégée."
---

## Définition

Le **realm** est le nom d'une zone protégée, envoyé par le serveur dans l'en-tête WWW-Authenticate avec un défi d'authentification. Il indique au client quel espace il tente d'ouvrir.

## Analogie

Le nom d'un étage verrouillé sur le panneau de l'ascenseur : il dit où l'on va, pas qui l'on est.

## En pratique

```http
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Basic realm="Espace admin"
```

## Pièges courants

- Croire que le realm identifie l'utilisateur : il décrit seulement la zone protégée.
- Utiliser un realm secret : il est affiché à tous les utilisateurs de la fenêtre de connexion.

## À retenir

- Le realm nomme la zone protégée.
- Il ne désigne jamais l'utilisateur.
