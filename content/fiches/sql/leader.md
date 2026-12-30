---
mot: LEADER
titre: LEADER
niveau: 3
voir_aussi: [PROMOTE, REPLICATION, FENCING]
docs:
  - titre: Patroni – Documentation
    url: https://patroni.readthedocs.io/en/latest/
defis:
  - affirmation: "Un seul nœud est leader à la fois, il accepte les écritures."
    reponse: vrai
    explication: "Deux leaders en même temps mèneraient à un split-brain."
    phrase: "Un seul nœud est leader à la fois."
  - affirmation: "Tous les nœuds d'un cluster Patroni acceptent les écritures."
    reponse: faux
    explication: "Seul le leader accepte les écritures ; les autres suivent sa réplication."
    phrase: "Les autres suivent sa réplication ; si lui tombe, un nouveau leader est élu."
---

## Définition

Le **leader** est le nœud d'un cluster haute disponibilité (comme Patroni) qui accepte les écritures. Il n'y en a qu'un à la fois : les autres nœuds suivent sa réplication, et si lui tombe, un nouveau leader est élu.

## Analogie

Le capitaine d'une équipe de rameurs : un seul donne le rythme, les autres suivent, et un nouveau est désigné si le capitaine est à terre.

## En pratique

```text
patronictl list
+ pg1  Leader   running
+ pg2  Replica  running
```

## Pièges courants

- Le leader n'est pas toujours le premier nœud installé : il change après une bascule.
- Se connecter directement à un réplica pour écrire échoue : l'application doit viser le leader.

## À retenir

- Un seul nœud est leader à la fois, il accepte les écritures.
- Les réplicas suivent le leader.
- L'élection d'un nouveau leader suit une panne, avec `FENCING` pour isoler l'ancien.
- Un seul nœud est leader à la fois.
- Les autres suivent sa réplication ; si lui tombe, un nouveau leader est élu.
