---
mot: ENDPOINT
titre: Endpoint
niveau: 2
voir_aussi: [RESSOURCE, OPENAPI, REST]
docs:
  - titre: MDN – Méthodes de requête HTTP
    url: https://developer.mozilla.org/fr/docs/Web/HTTP/Reference/Methods
defis:
  - affirmation: "GET /livres et POST /livres sont le même endpoint."
    reponse: faux
    explication: "Même chemin, autre méthode : ce sont deux endpoints."
    phrase: "Croire qu'une URL est un endpoint : `GET /livres` et `POST /livres` en font deux."
  - affirmation: "Un endpoint, c'est une méthode et un chemin."
    reponse: vrai
    explication: "Les deux ensemble désignent une opération de l'API."
    phrase: "Méthode + chemin."
---

## Définition

Un **endpoint** (point d'entrée) est un couple **méthode + chemin** qu'une API accepte : `GET /livres`, `POST /livres`, `GET /livres/{id}`. C'est l'unité que liste une documentation d'API et qu'on teste un par un.

## Analogie

Les guichets d'une mairie : même bâtiment (le chemin), mais le guichet « déclarer » n'est pas le guichet « consulter ».

## En pratique

```http
GET /livres HTTP/1.1
Host: api.exemple.fr

POST /livres HTTP/1.1
Host: api.exemple.fr
Content-Type: application/json

{"titre": "Notre-Dame de Paris"}
```

## Pièges courants

- Croire qu'une URL est un endpoint : `GET /livres` et `POST /livres` en font deux.
- Laisser un endpoint de test ou d'administration ouvert en production.

## À retenir

- Méthode + chemin.
- Même chemin, autre méthode : autre endpoint.
