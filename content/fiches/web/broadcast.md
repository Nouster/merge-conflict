---
mot: BROADCAST
titre: Diffusion
niveau: 3
voir_aussi: [CANAL, ABONNEMENT, WEBSOCKET]
docs:
  - titre: Spring – WebSockets et STOMP
    url: https://docs.spring.io/spring-framework/reference/web/websocket/stomp.html
defis:
  - affirmation: "Un broadcast vise un seul client."
    reponse: faux
    explication: "Il vise tous les clients d'un canal."
    phrase: "Un broadcast vise tous les clients d'un canal."
  - affirmation: "Avec plusieurs serveurs, un broadcast passe par un relais commun."
    reponse: vrai
    explication: "Sinon chaque serveur ne touche que ses clients."
    phrase: "Avec plusieurs serveurs, il faut un relais commun."
---

## Définition

Un **broadcast** (diffusion) envoie le **même message** à **tous** les clients connectés, ou à tous les abonnés d'un canal : un score qui change, une alerte. Avec plusieurs serveurs, il faut un relais commun (broker) pour toucher tout le monde.

## Analogie

L'annonce au micro dans une gare : tous les voyageurs l'entendent.

## En pratique

```bash
printf 'MESSAGE\ndestination:/topic/scores\n\n{"equipe":"Lyon","score":2}\0'
```

## Pièges courants

- Diffuser à tous une donnée qui ne concerne qu'un utilisateur.
- Ajouter un second serveur et oublier que ses clients ne reçoivent plus les diffusions de l'autre.

## À retenir

- Un broadcast vise tous les clients d'un canal.
- Avec plusieurs serveurs, il faut un relais commun.
