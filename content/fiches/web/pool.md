---
mot: POOL
titre: "Pool de connexions"
niveau: 2
voir_aussi: [COOKIE, REF]
docs:
  - titre: "MDN – Gestion des connexions HTTP/1.x"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Connection_management_in_HTTP_1.x
defis:
  - affirmation: "Un pool garde des connexions ouvertes pour éviter un nouveau handshake."
    reponse: vrai
    explication: "Chaque nouvelle connexion coûte un échange supplémentaire."
    phrase: "Un pool garde des connexions ouvertes pour éviter un nouveau handshake."
  - affirmation: "Un pool de connexions partage aussi les cookies entre les requêtes."
    reponse: faux
    explication: "Un pool ne partage pas les cookies : seule la connexion est réutilisée."
    phrase: "Un pool ne partage pas les cookies : c'est la connexion TCP qui est réutilisée, pas la session."
---

## Définition

Un **pool de connexions** garde ouvertes plusieurs connexions TCP vers un même hôte, pour réutiliser une connexion déjà établie au lieu d'en ouvrir une nouvelle à chaque requête.

## Analogie

Une flotte de taxis garés devant la gare : on en prend un libre au lieu d'en appeler un nouveau à chaque course.

## En pratique

```javascript
const https = require('https');
const agent = new https.Agent({ keepAlive: true, maxSockets: 6 });
```

## Pièges courants

- Un pool trop grand épuise les sockets du client comme du serveur, sans gain réel.
- Un pool ne partage pas les cookies : c'est la connexion TCP qui est réutilisée, pas la session.

## À retenir

- Un pool garde des connexions ouvertes pour éviter un nouveau handshake.
- Avec HTTP/2, une seule connexion suffit souvent à remplacer un pool.
