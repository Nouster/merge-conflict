---
mot: RETENTION
titre: Rétention des messages
niveau: 3
voir_aussi: [KAFKA, TOPIC, LECTEUR]
docs:
  - titre: Apache Kafka – Configuration des topics
    url: https://kafka.apache.org/documentation/#topicconfigs_retention.ms
defis:
  - affirmation: "La rétention compte à partir de la lecture du message."
    reponse: faux
    explication: "À partir de son écriture."
    phrase: "La rétention compte depuis l'écriture du message, lu ou non."
  - affirmation: "Une rétention longue permet de relire l'historique."
    reponse: vrai
    explication: "Pour rejouer un traitement."
    phrase: "Une rétention longue permet de rejouer l'historique."
---

## Définition

La **rétention** est la **durée** pendant laquelle un broker comme Kafka **garde** les messages, comptée depuis leur **écriture**, qu'ils aient été lus ou non : sept jours par défaut. Une rétention longue permet de **rejouer** l'historique.

## Analogie

Les enregistrements d'une caméra de surveillance, effacés au bout d'un mois.

## En pratique

```bash
kafka-configs.sh --bootstrap-server localhost:9092 --alter --entity-type topics \
  --entity-name commandes-payees --add-config retention.ms=604800000
```

## Pièges courants

- Laisser un lecteur arrêté plus longtemps que la rétention : des messages sont perdus pour lui.
- Garder des données personnelles plus longtemps que nécessaire.

## À retenir

- La rétention compte depuis l'écriture du message, lu ou non.
- Une rétention longue permet de rejouer l'historique.
