---
mot: WEBSOCKET
titre: WebSocket
niveau: 3
voir_aussi: [WEBHOOK, LATENCE, REVERSEPROXY]
docs:
  - titre: MDN – L'API WebSocket
    url: https://developer.mozilla.org/fr/docs/Web/API/WebSockets_API
defis:
  - affirmation: "Une WebSocket reste ouverte pour toujours une fois établie."
    reponse: faux
    explication: "La connexion finit toujours par couper : il faut prévoir la reconnexion."
    phrase: "Oublier la reconnexion : la connexion finit toujours par couper (réseau mobile, redémarrage)."
  - affirmation: "Une WebSocket commence par une requête HTTP."
    reponse: vrai
    explication: "Avec Upgrade: websocket, puis la réponse 101."
    phrase: "Démarre en HTTP, puis 101 Switching Protocols."
---

## Définition

Une **WebSocket** est une connexion **permanente et bidirectionnelle** entre le navigateur et le serveur : chacun peut envoyer un message quand il veut. Elle démarre par une requête HTTP avec `Upgrade: websocket` ; le serveur répond **101 Switching Protocols**, puis on ne parle plus HTTP sur cette connexion.

## Analogie

Un appel téléphonique, là où HTTP ressemble à un échange de lettres : la ligne reste ouverte et chacun parle quand il veut.

## En pratique

```http
GET /chat HTTP/1.1
Host: www.exemple.fr
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Version: 13

HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
```

## Pièges courants

- L'utiliser pour tout : pour lire une ressource de temps en temps, une requête HTTP suffit.
- Oublier la reconnexion : la connexion finit toujours par couper (réseau mobile, redémarrage).

## À retenir

- Connexion ouverte, messages dans les deux sens.
- Démarre en HTTP, puis 101 Switching Protocols.
- Prévoir la reconnexion.
