---
mot: "BUSY"
titre: "Occupé"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une boucle active consomme un cœur entier."
    reponse: vrai
    explication: "À éviter."
    phrase: "Courte attente."
  - affirmation: "L'attente busy est gratuite."
    reponse: faux
    explication: "Non."
    phrase: "L'utiliser pour de longues attentes."
---

## Définition

L'attente **busy** **occupe le processeur** en tournant.

## Analogie

Faire les cent pas.

## En Java

```java
class Busy { void spin(java.util.concurrent.atomic.AtomicBoolean f) { while (!f.get()) { Thread.onSpinWait(); } } }
```

## Pièges courants

- L'utiliser pour de longues attentes.
- Sans `volatile`.

## À retenir

- Courte attente.
- Sinon bloquer.
