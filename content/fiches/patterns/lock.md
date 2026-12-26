---
mot: "LOCK"
titre: "Verrou"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Prendre les verrous toujours dans le même ordre évite l'interblocage."
    reponse: vrai
    explication: "Règle simple."
    phrase: "`finally` pour libérer."
  - affirmation: "Un verrou se libère seul en fin de méthode."
    reponse: faux
    explication: "Pas un `Lock`."
    phrase: "Oublier `unlock`."
---

## Définition

Un **verrou** réserve une **section à un thread**.

## Analogie

La clé d'une cabine.

## En Java

```java
class Box {
    final java.util.concurrent.locks.Lock lock = new java.util.concurrent.locks.ReentrantLock();
    void use() { lock.lock(); try { } finally { lock.unlock(); } }
}
```

## Pièges courants

- Oublier `unlock`.
- Verrous pris en ordre différent.

## À retenir

- `finally` pour libérer.
- Ordre constant.
