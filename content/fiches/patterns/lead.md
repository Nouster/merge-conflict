---
mot: "LEAD"
titre: "Leader"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Dans un cluster, le leader reçoit les écritures dans des protocoles comme Raft."
    reponse: vrai
    explication: "Les autres suivent."
    phrase: "Un leader élu."
  - affirmation: "Un cluster Raft a plusieurs leaders en même temps."
    reponse: faux
    explication: "Un par mandat."
    phrase: "Supposer le leader éternel."
---

## Définition

Le **leader** est le **membre qui coordonne** : personne d'une équipe ou nœud d'un cluster.

## Analogie

Le chef d'orchestre.

## En Java

```java
class Node {
    boolean leader;   // un seul à la fois coordonne
}
```

## Pièges courants

- Supposer le leader éternel.
- Avoir deux leaders à la fois.

## À retenir

- Un leader élu.
- Sa panne déclenche une élection.
