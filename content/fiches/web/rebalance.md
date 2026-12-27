---
mot: REBALANCE
titre: "Rééquilibrage des partitions"
niveau: 3
voir_aussi: [GROUP, LAG]
docs:
  - titre: "Apache Kafka – documentation"
    url: https://kafka.apache.org/documentation/
defis:
  - affirmation: "Avec le protocole eager, tous les membres arrêtent de lire pendant un rebalance."
    reponse: vrai
    explication: "La redistribution se fait après un arrêt général du groupe."
    phrase: "Croire qu'un rebalance est instantané : avec le protocole eager, tous les membres arrêtent de lire."
  - affirmation: "Un rebalance ne change jamais l'affectation des partitions."
    reponse: faux
    explication: "Son rôle est justement de réaffecter les partitions."
    phrase: "Oublier que max.poll.interval.ms trop court peut provoquer des rebalances inutiles."
---

## Définition

Un **rebalance** redistribue les partitions d'un topic entre les membres d'un consumer group, par exemple quand un membre arrive, part ou ne répond plus. La lecture peut être suspendue pendant ce temps.

## Analogie

Un changement d'équipe en plein service : chacun reprend des tables, et le service ralentit le temps de la transition.

## En pratique

```text
[kafka] groupe commandes : rebalance en cours, 3 membres
[kafka] partition 2 réaffectée au membre consommateur-4
```

## Pièges courants

- Croire qu'un rebalance est instantané : avec le protocole eager, tous les membres arrêtent de lire.
- Oublier que max.poll.interval.ms trop court peut provoquer des rebalances inutiles.

## À retenir

- Un rebalance redistribue les partitions entre membres.
- Un membre trop lent peut déclencher un rebalance.
