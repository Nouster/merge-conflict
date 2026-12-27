---
mot: PUBSUB
titre: "PUBSUB : publication et abonnement"
niveau: 3
voir_aussi: [CHANNEL, PUBLISH]
docs:
  - titre: "Wikipedia – Publish–subscribe pattern"
    url: https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern
defis:
  - affirmation: "En pub/sub, l'émetteur ne connaît pas ses abonnés."
    reponse: vrai
    explication: "Le canal fait l'intermédiaire, ce qui découple les deux côtés."
    phrase: "Les émetteurs ne connaissent pas les abonnés : le canal fait l'intermédiaire."
  - affirmation: "Une file de messages et le pub/sub se comportent de la même façon."
    reponse: faux
    explication: "Dans une file, un seul consommateur traite chaque message ; en pub/sub, tous les abonnés le reçoivent."
    phrase: "Confondre pub/sub avec une file : dans une file, un seul consommateur traite chaque message."
---

## Définition

Le **pub/sub** (publication et abonnement) découple les émetteurs des abonnés : un éditeur publie sur un canal sans savoir qui écoute. Les abonnés se déclarent sur ce canal, et le broker leur transmet les messages.

## Analogie

Un journal à abonnement : l'imprimeur ne connaît pas chaque lecteur, le kiosque distribue à ceux qui ont demandé.

## En pratique

```bash
redis-cli SUBSCRIBE news
redis-cli PUBLISH news "nouveau message"
```

## Pièges courants

- Croire que le pub/sub stocke les messages : sans abonné, le message disparaît.
- Confondre pub/sub avec une file : dans une file, un seul consommateur traite chaque message.

## À retenir

- Les émetteurs ne connaissent pas les abonnés : le canal fait l'intermédiaire.
- Un abonné absent ne reçoit pas les messages passés.
