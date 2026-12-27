---
mot: "STRONG"
titre: "Cohérence forte"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Elle peut refuser de répondre en cas de partition."
    reponse: vrai
    explication: "CAP."
    phrase: "Choisir par cas."
  - affirmation: "La cohérence forte est toujours plus rapide."
    reponse: faux
    explication: "Non."
    phrase: "L'exiger partout."
---

## Définition

La **cohérence forte** : toute lecture voit **la dernière écriture**.

## Analogie

Un tableau unique.

## En Java

```java
class Strong { private volatile int v; }   // visibilité immédiate, sur un seul processus
```

## Pièges courants

- L'exiger partout.
- Ignorer la latence.

## À retenir

- Choisir par cas.
- Plus lente.
