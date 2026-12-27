---
mot: "SEMAPHORE"
titre: "Sémaphore"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un sémaphore à 3 permis laisse passer 3 threads."
    reponse: vrai
    explication: "Le 4e attend."
    phrase: "Plusieurs entrées."
  - affirmation: "Un sémaphore n'en laisse passer qu'un."
    reponse: faux
    explication: "Il en laisse N."
    phrase: "Oublier de rendre un permis."
---

## Définition

Un **sémaphore** distribue un **nombre limité de permis**.

## Analogie

Un parking à 3 places.

## En Java

```java
class Limit {
    final java.util.concurrent.Semaphore permits = new java.util.concurrent.Semaphore(3);
    void run() throws InterruptedException { permits.acquire(); permits.release(); }
}
```

## Pièges courants

- Oublier de rendre un permis.
- Le prendre pour un verrou d'exclusion.

## À retenir

- Plusieurs entrées.
- Toujours rendre.
