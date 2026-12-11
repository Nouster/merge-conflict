---
mot: ABONNEMENT
titre: Abonnement
niveau: 3
voir_aussi: [CANAL, STOMP, BROADCAST]
docs:
  - titre: Spring – WebSockets et STOMP
    url: https://docs.spring.io/spring-framework/reference/web/websocket/stomp.html
defis:
  - affirmation: "Un abonné reçoit aussi les messages envoyés avant son abonnement."
    reponse: faux
    explication: "Seulement ceux qui suivent."
    phrase: "Un abonné reçoit les messages publiés après son abonnement."
  - affirmation: "On se désabonne pour ne plus recevoir un canal."
    reponse: vrai
    explication: "Sans fermer la connexion."
    phrase: "On se désabonne d'un canal sans fermer la connexion."
---

## Définition

S'**abonner**, c'est demander à recevoir **désormais** chaque message d'un canal. En STOMP, la trame `SUBSCRIBE` le fait ; `UNSUBSCRIBE` l'annule sans fermer la connexion. Les messages publiés avant l'abonnement ne sont en général pas renvoyés.

## Analogie

S'abonner à un magazine : on reçoit les numéros suivants, pas les anciens.

## En pratique

```bash
printf 'UNSUBSCRIBE\nid:sub-1\n\n\0'
```

## Pièges courants

- Attendre les anciens messages après un abonnement tardif.
- Oublier de se désabonner en quittant une page : les messages arrivent toujours.

## À retenir

- Un abonné reçoit les messages publiés après son abonnement.
- On se désabonne d'un canal sans fermer la connexion.
