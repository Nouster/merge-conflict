---
mot: PONG
titre: "Réponse PONG"
niveau: 3
voir_aussi: [CLOSE]
docs:
  - titre: "MDN – WebSockets API"
    url: https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API
defis:
  - affirmation: "PONG est la réponse normale à un PING, signe qu'un pair est joignable."
    reponse: vrai
    explication: "Le texte de la fiche le dit : PONG est la réponse normale à un PING, signe qu'un pair est joignable."
    phrase: "PONG est la réponse normale à un PING, signe qu'un pair est joignable."
  - affirmation: "Un PONG garantit que toutes les requêtes du service fonctionnent."
    reponse: faux
    explication: "Il prouve seulement que le service répond au test, rien de plus."
    phrase: "Croire que PONG signifie que le service est en bonne santé : il prouve seulement qu'il répond à ce test."
---

## Définition

**PONG** est la réponse attendue à un `PING` : elle prouve que le pair est vivant et répond. Dans WebSocket, la trame pong est une trame de contrôle, et Redis répond `PONG` à la commande `PING`.

## Analogie

Un « bien reçu » renvoyé à un « allô ? » au téléphone.

## En pratique

```bash
redis-cli PING
# PONG
```

## Pièges courants

- Croire que PONG signifie que le service est en bonne santé : il prouve seulement qu'il répond à ce test.
- Confondre le PONG d'un WebSocket et celui de Redis : ce sont des mécanismes différents, même si le nom est identique.

## À retenir

- PONG est la réponse normale à un PING, signe qu'un pair est joignable.
- Redis répond `PONG` à la commande `PING` : c'est un test de disponibilité.
