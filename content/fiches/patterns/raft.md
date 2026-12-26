---
mot: "RAFT"
titre: "Raft"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une entrée est validée quand une majorité l'a."
    reponse: vrai
    explication: "Quorum."
    phrase: "Majorité."
  - affirmation: "Raft marche avec la minorité seule."
    reponse: faux
    explication: "Il faut la majorité."
    phrase: "Un nombre pair de nœuds."
---

## Définition

**Raft** est un **consensus** à leader et journal répliqué.

## Analogie

Une assemblée avec un président élu.

## En Java

```java
class Node { long term; boolean leader; }
```

## Pièges courants

- Un nombre pair de nœuds.
- Ignorer le quorum.

## À retenir

- Majorité.
- Journal identique.
