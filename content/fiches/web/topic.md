---
mot: TOPIC
titre: Topic
niveau: 3
voir_aussi: [KAFKA, PRODUCTEUR, LECTEUR]
docs:
  - titre: Apache Kafka – Concepts
    url: https://kafka.apache.org/documentation/#intro_concepts_and_terms
defis:
  - affirmation: "Un topic n'a qu'un seul lecteur possible."
    reponse: faux
    explication: "Plusieurs groupes peuvent le lire."
    phrase: "Plusieurs groupes de lecteurs peuvent lire le même topic."
  - affirmation: "On nomme un topic d'après le type d'événement."
    reponse: vrai
    explication: "`commandes-payees`."
    phrase: "On nomme un topic d'après le type d'événement qu'il porte."
---

## Définition

Un **topic** est un **fil nommé** où l'on publie des messages d'un **même type** : `commandes-payees`, `livres-ajoutes`. Plusieurs producteurs y écrivent, plusieurs groupes de lecteurs le lisent, chacun de son côté.

## Analogie

Une chaîne de télévision thématique : plusieurs émissions l'alimentent, chacun la regarde chez soi.

## En pratique

```bash
kafka-topics.sh --bootstrap-server localhost:9092 --create --topic commandes-payees --partitions 3
```

## Pièges courants

- Tout mettre dans un topic fourre-tout et filtrer chez chaque lecteur.
- Renommer un topic utilisé sans prévenir les lecteurs.

## À retenir

- Plusieurs groupes de lecteurs peuvent lire le même topic.
- On nomme un topic d'après le type d'événement qu'il porte.
