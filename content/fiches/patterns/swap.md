---
mot: "SWAP"
titre: "Échange"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une JVM paginée sur disque subit de longues pauses."
    reponse: vrai
    explication: "GC lent."
    phrase: "Atomique ou non."
  - affirmation: "Le swap accélère la JVM."
    reponse: faux
    explication: "Il la ralentit."
    phrase: "Laisser une JVM swapper."
---

## Définition

Le **swap** **échange** deux valeurs ou des pages mémoire et disque.

## Analogie

Intervertir deux livres.

## En Java

```java
class Sw { void swap(java.util.List<String> l) { java.util.Collections.swap(l, 0, 1); } }
```

## Pièges courants

- Laisser une JVM swapper.
- Échanger sans atomicité.

## À retenir

- Atomique ou non.
- Surveiller.
