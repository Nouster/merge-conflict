---
mot: "CONDITION"
titre: "Condition"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "`await` libère le verrou pendant l'attente."
    reponse: vrai
    explication: "Puis le reprend."
    phrase: "En boucle."
  - affirmation: "`await` garde le verrou."
    reponse: faux
    explication: "Il le relâche."
    phrase: "Attendre sans boucle."
---

## Définition

Une **Condition** permet d'**attendre** sous un `Lock`.

## Analogie

Une salle d'attente avec sonnette.

## En Java

```java
class Buf { java.util.concurrent.locks.Lock l = new java.util.concurrent.locks.ReentrantLock(); java.util.concurrent.locks.Condition notEmpty = l.newCondition(); }
```

## Pièges courants

- Attendre sans boucle.
- Signaler sans verrou.

## À retenir

- En boucle.
- `signalAll`.
