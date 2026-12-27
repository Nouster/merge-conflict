---
mot: GROUP
titre: "Groupe de consommateurs"
niveau: 3
voir_aussi: [KAFKA, REBALANCE]
docs:
  - titre: "Apache Kafka – documentation"
    url: https://kafka.apache.org/documentation/
defis:
  - affirmation: "Chaque partition est lue par un seul membre du groupe à la fois."
    reponse: vrai
    explication: "C'est ce qui garantit l'ordre de lecture au sein d'une partition."
    phrase: "Croire qu'un membre lit toutes les partitions : chaque partition n'est lue que par un seul membre du groupe."
  - affirmation: "Deux membres d'un même groupe lisent chacun toutes les partitions."
    reponse: faux
    explication: "Les partitions sont réparties : un membre ne lit que les siennes."
    phrase: "Oublier qu'un membre ajouté au-delà du nombre de partitions reste inactif."
---

## Définition

Un **consumer group** est un ensemble de consommateurs qui se partagent les partitions d'un topic : chaque partition n'est lue que par un seul membre à la fois.

## Analogie

Une équipe de caisses : chaque caisse sert une file précise, et les caissiers se répartissent les files entre eux.

## En pratique

```bash
kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group commandes
kafka-consumer-groups.sh --bootstrap-server localhost:9092 --list
```

## Pièges courants

- Croire qu'un membre lit toutes les partitions : chaque partition n'est lue que par un seul membre du groupe.
- Oublier qu'un membre ajouté au-delà du nombre de partitions reste inactif.

## À retenir

- Chaque partition est lue par un seul membre du groupe à la fois.
- Les membres se répartissent les partitions du topic.
