---
mot: "ATOMIC"
titre: "Atomique"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Deux opérations atomiques successives ne sont pas atomiques ensemble."
    reponse: vrai
    explication: "Une course reste possible."
    phrase: "`Atomic*`."
  - affirmation: "Tout code avec `Atomic` est sûr."
    reponse: faux
    explication: "Pas forcément."
    phrase: "Enchaîner sans protéger."
---

## Définition

Une opération **atomique** est **indivisible**.

## Analogie

Un virement : tout ou rien.

## En Java

```java
class At { java.util.concurrent.atomic.AtomicInteger n = new java.util.concurrent.atomic.AtomicInteger(); }
```

## Pièges courants

- Enchaîner sans protéger.
- Croire un `get` puis `set` atomique.

## À retenir

- `Atomic*`.
- `compareAndSet`.
