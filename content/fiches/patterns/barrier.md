---
mot: "BARRIER"
titre: "Barrière"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Si un thread échoue, la barrière se rompt pour les autres."
    reponse: vrai
    explication: "`BrokenBarrierException`."
    phrase: "Cyclique."
  - affirmation: "Une barrière libère un seul thread."
    reponse: faux
    explication: "Tous ensemble."
    phrase: "Prévoir moins de threads que de places."
---

## Définition

Une **barrière** fait **attendre** les threads **jusqu'à ce que tous arrivent**.

## Analogie

Le départ d'une course groupée.

## En Java

```java
class Bar { java.util.concurrent.CyclicBarrier b = new java.util.concurrent.CyclicBarrier(4); }
```

## Pièges courants

- Prévoir moins de threads que de places.
- Oublier la rupture.

## À retenir

- Cyclique.
- Timeout.
