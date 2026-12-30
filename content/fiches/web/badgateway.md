---
mot: "BADGATEWAY"
titre: "502 Bad Gateway"
niveau: 3
voir_aussi: [FRESH]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/502
defis:
  - reponse: vrai
    affirmation: "Le 502 vient de la passerelle, pas du client ni de l'application elle-même."
    explication: "Le proxy a reçu une réponse invalide de l'amont."
    phrase: "Le 502 vient de la passerelle, pas du client ni de l'application elle-même."
  - reponse: faux
    affirmation: "Un 502 signifie que le navigateur a envoyé une requête mal formée."
    explication: "L'en-tête `Retry-After` peut indiquer quand réessayer."
    phrase: "L'en-tête `Retry-After` peut indiquer quand réessayer."
---

## Définition

Le statut **502 Bad Gateway** signifie qu'un serveur agissant comme passerelle ou proxy a reçu une réponse invalide de son serveur amont. Le problème se situe derrière le proxy.

## Analogie

Un standardiste qui reçoit une réponse incompréhensible du service interne et ne peut rien transmettre.

## En pratique

```http
HTTP/1.1 502 Bad Gateway
Content-Type: text/html
Retry-After: 30
```

## Pièges courants

- Ne pas confondre avec 504 : ici l'amont a répondu mal, pas trop lentement.
- Le 502 vient du proxy : il ne prouve pas à lui seul que l'application est en panne.

## À retenir

- Le 502 vient de la passerelle, pas du client ni de l'application elle-même.
- L'en-tête `Retry-After` peut indiquer quand réessayer.
