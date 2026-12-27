---
mot: "CRDT"
titre: "CRDT"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La fusion prend le maximum par nœud pour un compteur croissant."
    reponse: vrai
    explication: "Idempotente."
    phrase: "Fusion commutative."
  - affirmation: "Un CRDT exige un verrou global."
    reponse: faux
    explication: "Non."
    phrase: "Fusionner en additionnant deux fois."
---

## Définition

Un **CRDT** fusionne des copies **sans conflit**.

## Analogie

Des cahiers qu'on réunit sans ratures.

## En Java

```java
class GCounter { java.util.Map<String, Integer> byNode = new java.util.HashMap<>(); int value() { return byNode.values().stream().mapToInt(i -> i).sum(); } }
```

## Pièges courants

- Fusionner en additionnant deux fois.
- Ignorer la croissance.

## À retenir

- Fusion commutative.
- Convergence.
