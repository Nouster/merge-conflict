---
mot: "LEAK"
titre: "Fuite"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une collection statique qui grossit empêche la collecte."
    reponse: vrai
    explication: "Référence conservée."
    phrase: "Borner."
  - affirmation: "Le GC supprime tout objet, même référencé."
    reponse: faux
    explication: "Non."
    phrase: "Caches sans limite."
---

## Définition

Une **fuite** : des ressources **retenues et jamais libérées**.

## Analogie

Un robinet qui goutte.

## En Java

```java
class Leak { static final java.util.List<byte[]> CACHE = new java.util.ArrayList<>(); }   // ne se vide jamais
```

## Pièges courants

- Caches sans limite.
- Ressources non fermées.

## À retenir

- Borner.
- Profiler.
