---
mot: QOS
titre: "Qualité de service"
niveau: 3
voir_aussi: [AMQP, PULL]
docs:
  - titre: "MQTT.org – spécifications"
    url: https://mqtt.org/
defis:
  - affirmation: "En MQTT, QoS 1 peut livrer un message plusieurs fois."
    reponse: vrai
    explication: "QoS 1 garantit l'arrivée, mais pas l'unicité du message."
    phrase: "Croire que QoS 1 évite les doublons : QoS 1 peut livrer un message plusieurs fois."
  - affirmation: "QoS 2 est le niveau le plus léger en échanges."
    reponse: faux
    explication: "QoS 2 est le plus lourd, car il échange plusieurs confirmations."
    phrase: "Confondre la QoS d'un prefetch AMQP avec celle de MQTT : ce sont deux notions différentes."
---

## Définition

La **QoS** (qualité de service) définit la garantie de livraison ou de priorité d'un message. En MQTT, trois niveaux existent : 0, au plus une fois ; 1, au moins une fois ; 2, exactement une fois.

## Analogie

Un colis : envoi standard sans suivi, envoi avec accusé, ou envoi recommandé avec signature.

## En pratique

```text
QoS 0  au plus une fois    (aucune confirmation)
QoS 1  au moins une fois   (PUBACK)
QoS 2  exactement une fois
```

## Pièges courants

- Croire que QoS 1 évite les doublons : QoS 1 peut livrer un message plusieurs fois.
- Confondre la QoS d'un prefetch AMQP avec celle de MQTT : ce sont deux notions différentes.

## À retenir

- MQTT définit trois niveaux de garantie de livraison.
- QoS 2 est le plus lourd, car il échange plusieurs confirmations.
