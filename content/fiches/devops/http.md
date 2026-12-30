---
mot: HTTP
titre: "HTTP"
niveau: 2
voir_aussi: [OUTAGE, REVERT, TLS]
docs:
  - titre: "MDN – HTTP"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP
defis:
  - affirmation: "Chaque réponse HTTP porte un code d'état."
    reponse: vrai
    explication: "Chaque réponse porte un code d'état."
    phrase: "Requête puis réponse."
  - affirmation: "HTTP se souvient tout seul des requêtes précédentes."
    reponse: faux
    explication: "Un code 200 sur une page d'erreur trompe les outils."
    phrase: "HTTP ne garde pas la mémoire : chaque requête est indépendante."
---

## Définition

**HTTP** est le protocole des requêtes et réponses du web. Chaque réponse porte un code d'état.

## Analogie

Une commande au guichet et le ticket de réponse.

## En pratique

```http
GET /health HTTP/1.1
Host: example.com
```

## Pièges courants

- HTTP ne garde pas la mémoire : chaque requête est indépendante.
- Un code 200 sur une page d'erreur trompe les outils.

## À retenir

- Requête puis réponse.
- Le code d'état dit le résultat.
