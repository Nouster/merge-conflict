---
mot: KAFKA
titre: Apache Kafka
niveau: 3
voir_aussi: [TOPIC, RETENTION, PRODUCTEUR]
docs:
  - titre: Apache Kafka – Introduction
    url: https://kafka.apache.org/intro
defis:
  - affirmation: "Kafka supprime un message dès qu'il a été lu."
    reponse: faux
    explication: "Il le garde pendant la rétention."
    phrase: "Kafka garde les messages pendant la rétention, même après lecture."
  - affirmation: "Plusieurs lecteurs peuvent relire le même topic chacun à son rythme."
    reponse: vrai
    explication: "Chacun garde sa position."
    phrase: "Chaque groupe de lecteurs garde sa position et peut relire."
---

## Définition

**Kafka** est une plateforme de **journal d'événements** distribuée, née chez LinkedIn. Les messages s'ajoutent à la fin de **topics** et y restent pendant la **rétention**, même après lecture. Chaque groupe de lecteurs garde sa **position** et peut relire.

## Analogie

Un registre où l'on écrit chaque événement à la suite : chacun le lit à son rythme, rien n'est effacé tout de suite.

## En pratique

```bash
kafka-console-producer.sh --bootstrap-server localhost:9092 --topic commandes
kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic commandes --from-beginning
```

## Pièges courants

- Utiliser Kafka comme une file classique et s'étonner que les messages restent.
- Choisir Kafka pour trois messages par jour alors qu'une simple file suffit.

## À retenir

- Kafka garde les messages pendant la rétention, même après lecture.
- Chaque groupe de lecteurs garde sa position et peut relire.
