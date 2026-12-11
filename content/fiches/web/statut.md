---
mot: STATUT
titre: Code de statut
niveau: 1
voir_aussi: [REPONSE, GET, API]
docs:
  - titre: MDN – Codes de statut HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Status
defis:
  - affirmation: "Une erreur 404 signifie que le serveur est en panne."
    reponse: faux
    explication: "Le 4 désigne une erreur du client : il demande une ressource qui n'existe pas."
    phrase: "Croire qu'un 4xx est une panne du serveur : c'est la demande du client qui pose problème."
  - affirmation: "Un code 5xx signale une erreur du serveur."
    reponse: vrai
    explication: "4xx : le client ; 5xx : le serveur."
    phrase: "2xx réussi, 3xx redirection, 4xx client, 5xx serveur."
---

## Définition

Le **code de statut** est un nombre à trois chiffres dans la première ligne de la réponse. Le **premier chiffre** donne la famille : 2xx réussi, 3xx redirection, 4xx erreur du client, 5xx erreur du serveur.

## Analogie

Le voyant d'un lave-linge : vert, terminé ; orange, porte mal fermée (à toi de corriger) ; rouge, panne (appelle le réparateur).

## En pratique

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{"erreur": "Livre 999 introuvable"}
```

## Pièges courants

- Croire qu'un 4xx est une panne du serveur : c'est la demande du client qui pose problème.
- Confondre 401 (pas identifié) et 403 (identifié, mais pas autorisé).

## À retenir

- 2xx réussi, 3xx redirection, 4xx client, 5xx serveur.
- Le premier chiffre donne la famille.
