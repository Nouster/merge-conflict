---
mot: PRODUCTEUR
titre: Producteur
niveau: 3
voir_aussi: [TOPIC, LECTEUR, BROKER]
docs:
  - titre: Apache Kafka – API producteur
    url: https://kafka.apache.org/documentation/#producerapi
defis:
  - affirmation: "Le producteur doit connaître ses lecteurs."
    reponse: faux
    explication: "Il publie sans les connaître."
    phrase: "Le producteur publie sans connaître les lecteurs."
  - affirmation: "Un producteur peut attendre l'accusé de réception du broker."
    reponse: vrai
    explication: "Pour ne pas perdre le message."
    phrase: "Il peut attendre l'accusé du broker pour ne pas perdre le message."
---

## Définition

Un **producteur** est le programme qui **publie** des messages dans un topic ou une file. Il ne connaît **pas** les lecteurs : il dépose et continue. Il peut attendre l'**accusé de réception** du broker pour être sûr que le message est stocké.

## Analogie

Un journaliste qui envoie son article à la rédaction sans savoir qui le lira.

## En pratique

```bash
echo '{"id":12,"montant":42}' | kafka-console-producer.sh --bootstrap-server localhost:9092 --topic commandes-payees
```

## Pièges courants

- Publier sans attendre l'accusé de réception et perdre des messages en cas de panne.
- Appeler directement chaque lecteur au lieu de publier une fois.

## À retenir

- Le producteur publie sans connaître les lecteurs.
- Il peut attendre l'accusé du broker pour ne pas perdre le message.
