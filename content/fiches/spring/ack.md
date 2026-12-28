---
mot: ACK
titre: "Acknowledgment"
niveau: 3
voir_aussi: ["PIPELINE", "CIRCUIT"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Sans accusé de réception, le broker peut renvoyer le message."
    reponse: vrai
    explication: "Il considère le message non traité."
    phrase: "Confirmation de traitement"
  - affirmation: "Le message est supprimé dès sa réception, sans accusé."
    reponse: faux
    explication: "Il reste en attente tant que l'accusé manque."
    phrase: "Envoyer l'ack avant le traitement : en cas de panne, le message est perdu."
---

## Définition

Confirmation **envoyée au broker** qu'un message a été traité, pour qu'il ne soit pas renvoyé.

## Analogie

Comme signer le registre de livraison : le facteur sait que la lettre est bien arrivée.

## En Java

```java
void demo(Channel channel, long tag) throws Exception {
    channel.basicAck(tag, false); // message traité
}
```

## Pièges courants

- Envoyer l'ack avant le traitement : en cas de panne, le message est perdu.
- Oublier l'ack : le message est livré une nouvelle fois.

## À retenir

- Confirmation de traitement
- Sans ack, redistribution
