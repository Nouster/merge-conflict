---
mot: CANAL
titre: Canal de messages
niveau: 3
voir_aussi: [ABONNEMENT, BROADCAST, STOMP]
docs:
  - titre: Spring – WebSockets et STOMP
    url: https://docs.spring.io/spring-framework/reference/web/websocket/stomp.html
defis:
  - affirmation: "Un canal ne peut avoir qu'un seul abonné."
    reponse: faux
    explication: "Il peut en avoir autant qu'on veut."
    phrase: "Un canal peut avoir de nombreux abonnés."
  - affirmation: "Un canal par salle de discussion évite d'envoyer tout à tout le monde."
    reponse: vrai
    explication: "Chacun reçoit ce qui le concerne."
    phrase: "Un canal par sujet évite d'envoyer tout à tout le monde."
---

## Définition

Un **canal** est un **fil nommé** de messages, comme `/topic/chat-42`. Les clients s'y **abonnent**, et chaque message publié sur ce canal leur est distribué. On découpe par sujet pour que chacun ne reçoive que ce qui le concerne.

## Analogie

Les fréquences d'un talkie-walkie : on écoute celle de son équipe.

## En pratique

```bash
# Trame STOMP pour s'abonner à un canal
printf 'SUBSCRIBE\nid:sub-1\ndestination:/topic/chat-42\n\n\0'
```

## Pièges courants

- Tout publier sur un seul canal géant et filtrer côté client.
- Laisser n'importe qui s'abonner à un canal privé sans vérifier ses droits.

## À retenir

- Un canal peut avoir de nombreux abonnés.
- Un canal par sujet évite d'envoyer tout à tout le monde.
