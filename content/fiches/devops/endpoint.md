---
mot: ENDPOINT
titre: "Point d'accès"
niveau: 2
voir_aussi: [LOGS, ADMIN, PROPERTIES]
docs:
  - titre: "MDN – Point d'accès"
    url: https://developer.mozilla.org/en-US/docs/Web/URI
defis:
  - affirmation: "Un endpoint de santé ne doit pas trop en dire."
    reponse: vrai
    explication: "Un **endpoint** est une URL précise où un service répond à une demande."
    phrase: "URL d'un service."
  - affirmation: "Un endpoint non documenté est protégé."
    reponse: faux
    explication: "Exposer des informations de diagnostic aide les attaquants."
    phrase: "Un endpoint caché n'est pas protégé pour autant."
---

## Définition

Un **endpoint** est une URL précise où un service répond à une demande.

## Analogie

Un guichet parmi d'autres.

## En pratique

```http
GET /health HTTP/1.1
Host: api.example.com
```

## Pièges courants

- Un endpoint caché n'est pas protégé pour autant.
- Exposer des informations de diagnostic aide les attaquants.

## À retenir

- URL d'un service.
- À protéger.
