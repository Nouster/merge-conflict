---
mot: "RELEASE"
titre: "Libérer"
niveau: 2
voir_aussi: ["TOOLKIT", "REUSING", "MUTEX"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "Placer la libération dans un `finally` la garantit."
    reponse: vrai
    explication: "Même en cas d'exception."
    phrase: "Toute acquisition a sa libération."
  - affirmation: "Une exception libère toujours les verrous explicites."
    reponse: faux
    explication: "Il faut un `finally`."
    phrase: "Libérer hors d'un `finally`."
---

## Définition

**Libérer** une ressource la **rend disponible** aux autres.

## Analogie

Rendre un livre à la bibliothèque.

## En Java

```java
class Guarded {
    final java.util.concurrent.locks.ReentrantLock lock = new java.util.concurrent.locks.ReentrantLock();
    void run() { lock.lock(); try { } finally { lock.unlock(); } }   // toujours libéré
}
```

## Pièges courants

- Libérer hors d'un `finally`.
- Libérer deux fois.

## À retenir

- Toute acquisition a sa libération.
- `try-with-resources` le fait seul.
