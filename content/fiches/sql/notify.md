---
mot: NOTIFY
titre: NOTIFY
niveau: 3
voir_aussi: [TRIGGER, CDC, QUEUE]
docs:
  - titre: Documentation PostgreSQL – NOTIFY
    url: https://www.postgresql.org/docs/current/sql-notify.html
defis:
  - affirmation: "Une notification NOTIFY est conservée jusqu'à ce qu'une session l'écoute."
    reponse: faux
    explication: "Elle n'est reçue que par les sessions qui écoutent au moment de l'envoi, elle n'est pas stockée."
    phrase: "La notification n'est reçue que si la session écoute au moment de l'envoi : elle n'est pas stockée."
  - affirmation: "Une session abonnée avec LISTEN reçoit les messages envoyés par NOTIFY sur ce canal."
    reponse: vrai
    explication: "NOTIFY envoie sur un canal nommé, que LISTEN permet de suivre."
    phrase: "LISTEN pour s'abonner."
---

## Définition

**`NOTIFY`** envoie un message sur un **canal** ; les sessions qui ont fait `LISTEN` sur ce canal le reçoivent. C'est utile pour réagir à un changement sans interroger la base en boucle.

## Analogie

Une sonnette : elle ne sonne que si quelqu'un est chez soi. Il n'y a pas de boîte aux lettres : si l'on est absent, on ne reçoit rien.

## En pratique

```text
-- session A
LISTEN commandes;

-- session B
NOTIFY commandes, 'commande 42';
```

## Pièges courants

- La notification n'est reçue que si la session écoute au moment de l'envoi : elle n'est pas stockée.
- Utiliser NOTIFY comme file de messages durable : une coupure de connexion fait perdre les messages.

## À retenir

- NOTIFY canal, message.
- LISTEN pour s'abonner.
- Sans écouteur, le message est perdu.
