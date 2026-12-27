---
mot: "CRASH"
titre: "Crash"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un service doit survivre à un redémarrage à tout moment."
    reponse: vrai
    explication: "Sans perte."
    phrase: "Reprendre."
  - affirmation: "Un crash exécute toujours les `finally`."
    reponse: faux
    explication: "Pas un arrêt dur."
    phrase: "Supposer un arrêt propre."
---

## Définition

Un **crash** est un **arrêt brutal** d'un processus.

## Analogie

Une panne de courant.

## En Java

```java
class Recover { void start() { /* rejoue le journal */ } }
```

## Pièges courants

- Supposer un arrêt propre.
- Perdre l'état en mémoire.

## À retenir

- Reprendre.
- Journaliser.
