---
mot: FOLLOWER
titre: "Réplica suiveur"
niveau: 3
voir_aussi: [LEADER, SYNC]
docs:
  - titre: "Raft – site officiel"
    url: https://raft.github.io/
defis:
  - affirmation: "Un follower qui reçoit une écriture la redirige vers le leader."
    reponse: vrai
    explication: "Seul le leader ordonne les écritures ; le follower ne fait que recopier."
    phrase: "Croire qu'un follower peut accepter une écriture : il la redirige vers le leader."
  - affirmation: "Un follower peut ordonner les écritures tant que le leader ne répond pas."
    reponse: faux
    explication: "Il doit d'abord devenir candidat et gagner une élection pour diriger."
    phrase: "Oublier qu'un follower en retard rattrape son retard en recopiant le journal du leader."
---

## Définition

Un **follower** est un nœud qui recopie le journal du leader et n'ordonne aucune écriture. Il vote, et peut lancer une élection si le leader ne répond plus.

## Analogie

Un élève qui recopie le cahier du professeur : il ne dicte pas le cours, mais il peut prendre la relève.

## En pratique

```text
noeud-1  leader    index 1042
noeud-2  follower  index 1042
noeud-3  follower  index 1040
```

## Pièges courants

- Croire qu'un follower peut accepter une écriture : il la redirige vers le leader.
- Oublier qu'un follower en retard rattrape son retard en recopiant le journal du leader.

## À retenir

- Un follower recopie le journal du leader.
- Sans nouvelles du leader, un follower peut lancer une élection.
