---
mot: STOMP
titre: STOMP
niveau: 3
voir_aussi: [WEBSOCKET, CANAL, ABONNEMENT]
docs:
  - titre: STOMP – Spécification 1.2
    url: https://stomp.github.io/stomp-specification-1.2.html
defis:
  - affirmation: "STOMP remplace les WebSockets."
    reponse: faux
    explication: "Il se pose dessus."
    phrase: "STOMP se pose sur une WebSocket, il ne la remplace pas."
  - affirmation: "Une trame STOMP a une commande, des en-têtes et un corps."
    reponse: vrai
    explication: "Comme un petit message HTTP."
    phrase: "Une trame STOMP a une commande, des en-têtes et un corps."
---

## Définition

**STOMP** est un petit protocole **texte** de messagerie : des trames avec une commande (`CONNECT`, `SUBSCRIBE`, `SEND`), des en-têtes et un corps. Avec Spring, on le pose souvent **sur** une WebSocket pour avoir des canaux et des abonnements tout prêts.

## Analogie

Une grammaire commune posée sur une ligne téléphonique : la ligne transporte, la grammaire organise.

## En pratique

```bash
printf 'SEND\ndestination:/app/chat-42\ncontent-type:text/plain\n\nBonjour\0'
```

## Pièges courants

- Réécrire à la main un système d'abonnements que STOMP fournit déjà.
- Confondre STOMP (le format des messages) et WebSocket (la connexion).

## À retenir

- STOMP se pose sur une WebSocket, il ne la remplace pas.
- Une trame STOMP a une commande, des en-têtes et un corps.
