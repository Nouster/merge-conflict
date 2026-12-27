---
mot: LEADER
titre: "Nœud leader"
niveau: 3
voir_aussi: [FOLLOWER, SYNC]
docs:
  - titre: "Raft – site officiel"
    url: https://raft.github.io/
defis:
  - affirmation: "Seul le leader ordonne les écritures d'un cluster Raft."
    reponse: vrai
    explication: "Les followers recopient le journal du leader sans l'ordonner."
    phrase: "Croire qu'un follower peut accepter une écriture : seul le leader ordonne les écritures."
  - affirmation: "Un cluster privé de majorité peut quand même élire un leader."
    reponse: faux
    explication: "Sans majorité, aucune élection ne peut aboutir."
    phrase: "Oublier qu'un cluster sans majorité de nœuds ne peut pas élire de leader."
---

## Définition

Le **leader** est le nœud d'un cluster qui reçoit et ordonne les écritures. Il est élu parmi les nœuds, par exemple avec l'algorithme Raft.

## Analogie

Le chef de chantier : il donne l'ordre, et les autres suivent ses consignes.

## En pratique

```bash
etcdctl endpoint status --write-out=table
etcdctl endpoint health
```

## Pièges courants

- Croire qu'un follower peut accepter une écriture : seul le leader ordonne les écritures.
- Oublier qu'un cluster sans majorité de nœuds ne peut pas élire de leader.

## À retenir

- Un leader est élu par vote, avec l'accord d'une majorité de nœuds.
- Quand le leader tombe, le cluster en élit un autre.
