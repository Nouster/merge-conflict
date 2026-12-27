---
mot: NATS
titre: "Messagerie NATS"
niveau: 3
voir_aussi: [KAFKA, AMQP]
docs:
  - titre: "NATS – documentation"
    url: https://docs.nats.io/
defis:
  - affirmation: "Le cœur de NATS ne persiste pas les messages par défaut."
    reponse: vrai
    explication: "La persistance passe par un module dédié, qu'il faut activer."
    phrase: "Croire que NATS garde les messages : le cœur de NATS fonctionne au plus une fois, sans persistance par défaut."
  - affirmation: "Un sujet NATS est toujours reçu par un seul abonné."
    reponse: faux
    explication: "Tous les abonnés du sujet le reçoivent, sauf dans un queue group."
    phrase: "Confondre sujet et file : un sujet est reçu par tous les abonnés, sauf dans un queue group."
---

## Définition

**NATS** est une messagerie légère publish/subscribe : les messages portent un sujet hiérarchique, et les abonnés reçoivent ceux qui correspondent. Le serveur est écrit en Go.

## Analogie

Une radio : l'émetteur diffuse sur une fréquence, et seuls les récepteurs calés dessus entendent le message.

## En pratique

```bash
nats sub "commandes.>"
nats pub commandes.eu.creee "42"
```

## Pièges courants

- Croire que NATS garde les messages : le cœur de NATS fonctionne au plus une fois, sans persistance par défaut.
- Confondre sujet et file : un sujet est reçu par tous les abonnés, sauf dans un queue group.

## À retenir

- Les messages portent un sujet hiérarchique, comme commandes.eu.
- Un queue group répartit les messages entre abonnés.
