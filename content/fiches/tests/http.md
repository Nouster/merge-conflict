---
mot: HTTP
titre: "HTTP"
niveau: 1
voir_aussi: [API, REQUEST, RESPONSE, STATUS]
docs:
  - titre: "MDN – HTTP"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP
defis:
  - affirmation: "Un code `4xx` signale une erreur côté client."
    reponse: vrai
    explication: "`5xx` désigne le serveur."
    phrase: "`2xx` réussite, `4xx` erreur du client, `5xx` erreur du serveur."
  - affirmation: "Vérifier le code `200` suffit à prouver que la réponse est correcte."
    reponse: faux
    explication: "Le contenu peut être faux."
    phrase: "Vérifier seulement le code `200` sans regarder le contenu de la réponse."
---

## Définition

HTTP est le **protocole de requête et de réponse du Web** : le client demande, le serveur répond avec un code d'état. Les tests d'API envoient des requêtes et vérifient ces réponses.

## Analogie

Un guichet : on dépose une demande, on reçoit une réponse avec un tampon « accepté » ou « refusé ».

## En pratique

```http
GET /users/42 HTTP/1.1
Host: example.com
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

{"id": 42, "name": "Ada"}
```

## Pièges courants

- Vérifier seulement le code `200` sans regarder le contenu de la réponse.
- Croire que le serveur se souvient de la requête précédente : le protocole est sans état.

## À retenir

- Une requête, une réponse.
- `2xx` réussite, `4xx` erreur du client, `5xx` erreur du serveur.
