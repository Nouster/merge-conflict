---
mot: "CAS"
titre: "Compare-and-swap"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "`compareAndSet` renvoie `false` si la valeur a changé."
    reponse: vrai
    explication: "Alors on recommence."
    phrase: "Sans verrou."
  - affirmation: "CAS prend un verrou."
    reponse: faux
    explication: "Il s'en passe."
    phrase: "Ignorer le problème ABA."
---

## Définition

**Compare-and-swap** écrit **seulement si la valeur est celle attendue**.

## Analogie

Remplacer un article s'il est toujours en rayon.

## En Java

```java
class Inc { java.util.concurrent.atomic.AtomicInteger n = new java.util.concurrent.atomic.AtomicInteger(); void add() { int v; do { v = n.get(); } while (!n.compareAndSet(v, v + 1)); } }
```

## Pièges courants

- Ignorer le problème ABA.
- Boucler sous forte contention.

## À retenir

- Sans verrou.
- Réessayer.
