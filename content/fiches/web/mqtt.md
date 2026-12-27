---
mot: MQTT
titre: "MQTT : messagerie légère pour capteurs"
niveau: 3
voir_aussi: [SOCKETIO, SQS]
docs:
  - titre: "MQTT.org – site officiel"
    url: https://mqtt.org/
defis:
  - affirmation: "En MQTT, la QoS 0, 1 ou 2 règle la garantie de livraison."
    reponse: vrai
    explication: "Les trois niveaux vont de l'envoi au mieux jusqu'à la livraison exactement une fois."
    phrase: "La QoS règle la garantie de livraison : 0, 1 ou 2."
  - affirmation: "En MQTT, les clients s'envoient directement les messages sans broker."
    reponse: faux
    explication: "Le broker reçoit et redistribue les messages aux abonnés."
    phrase: "Oublier que le broker, pas le client, relaie les messages : un broker arrêté coupe tout."
---

## Définition

**MQTT** est un protocole de messagerie léger, en publish/subscribe, prévu pour des appareils aux ressources limitées. Il s'appuie sur des topics hiérarchiques et trois niveaux de qualité de service (QoS 0, 1 et 2).

## Analogie

Une messagerie de bureau pour capteurs : très légère, avec un accusé de réception optionnel.

## En pratique

```bash
mosquitto_sub -t 'maison/salon/temperature' -q 1
mosquitto_pub -t 'maison/salon/temperature' -m '21.5' -q 1
```

## Pièges courants

- Croire que QoS 2 est toujours préférable : il ajoute des échanges et de la latence.
- Oublier que le broker, pas le client, relaie les messages : un broker arrêté coupe tout.

## À retenir

- MQTT relaie les messages via un broker, par topics hiérarchiques.
- La QoS règle la garantie de livraison : 0, 1 ou 2.
