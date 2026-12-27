---
mot: FENCING
titre: FENCING
niveau: 3
voir_aussi: [LEADER, PROMOTE, REPLICATION]
docs:
  - titre: ClusterLabs – Documentation Pacemaker
    url: https://clusterlabs.org/pacemaker/doc/
defis:
  - affirmation: "Le fencing empêche l'ancien primaire d'écrire après une bascule."
    reponse: vrai
    explication: "Isoler le nœud défaillant évite deux primaires qui écrivent en même temps."
    phrase: "Le fencing isole le nœud pour qu'il n'écrive plus."
  - affirmation: "Le fencing redémarre le serveur défaillant pour le remettre en service."
    reponse: faux
    explication: "Le fencing isole ; remettre le nœud en service est une étape séparée."
    phrase: "Le fencing isole le nœud : il ne le redémarre pas."
---

## Définition

Le **fencing** isole un nœud défaillant (coupure d'alimentation, de réseau ou d'accès disque) pour qu'il ne puisse plus écrire. Sans lui, un ancien primaire qui revient peut écrire en même temps que le nouveau : c'est le split-brain.

## Analogie

Un chef de chantier qui coupe le courant d'une machine avant d'en démarrer une autre, pour éviter que les deux tournent sur la même pièce.

## En pratique

```text
# couper l'ancien primaire (STONITH)
node1 : power off
```

## Pièges courants

- Le fencing n'est pas un simple failover : sans lui, l'ancien primaire peut revenir et écrire.
- Isoler un nœud ne le répare pas : la remise en service est une décision séparée.

## À retenir

- Le fencing isole un nœud défaillant pour éviter le split-brain.
- STONITH (« Shoot The Other Node In The Head ») en est une méthode.
- Un cluster sans fencing peut avoir deux primaires.
- Le fencing isole le nœud pour qu'il n'écrive plus.
- Le fencing isole le nœud : il ne le redémarre pas.
