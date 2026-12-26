---
mot: LAG
titre: "Retard de consommation"
niveau: 3
voir_aussi: [KAFKA, GROUP]
docs:
  - titre: "Apache Kafka – documentation"
    url: https://kafka.apache.org/documentation/
defis:
  - affirmation: "Le lag se compte en messages, alors que la latence se mesure en temps."
    reponse: vrai
    explication: "Un même retard peut donner une latence très différente selon le débit."
    phrase: "Croire qu'un lag faible est toujours bon : il mesure la lecture, pas la réussite du traitement."
  - affirmation: "Un lag nul garantit que chaque message a été traité avec succès."
    reponse: faux
    explication: "Le lag mesure seulement la lecture : un message peut être lu puis mal traité."
    phrase: "Confondre lag et latence : le lag se compte en messages, la latence se mesure en temps."
---

## Définition

Le **lag** (retard) est l'écart entre le dernier message produit et le dernier message lu par un consommateur, mesuré en offsets. Un lag qui croît signale un consommateur trop lent.

## Analogie

Une file qui s'allonge à la caisse : plus les clients restent, plus le délai entre l'arrivée et le passage grandit.

## En pratique

```text
GROUP      TOPIC      PARTITION  CURRENT-OFFSET  LOG-END-OFFSET  LAG
commandes  commandes  0          1042            1057            15
```

## Pièges courants

- Croire qu'un lag faible est toujours bon : il mesure la lecture, pas la réussite du traitement.
- Confondre lag et latence : le lag se compte en messages, la latence se mesure en temps.

## À retenir

- Le lag est l'écart entre le dernier message produit et celui lu.
- Un lag qui croît signale un consommateur trop lent.
