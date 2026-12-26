---
mot: "FAILFAST"
titre: "Fail-fast"
niveau: 3
voir_aussi: ["MUTABLE", "PRECOND", "INVERSION"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Modifier une liste pendant un for-each provoque souvent une exception."
    reponse: vrai
    explication: "Sans garantie."
    phrase: "Tôt et clair."
  - affirmation: "La détection est garantie à coup sûr."
    reponse: faux
    explication: "Au mieux."
    phrase: "Compter sur la détection pour la correction."
---

## Définition

**Fail-fast** : **signaler l'erreur immédiatement**.

## Analogie

Une alarme à la première fumée.

## En Java

```java
class Ff { void set(String s) { java.util.Objects.requireNonNull(s); } }
```

## Pièges courants

- Compter sur la détection pour la correction.
- Avaler l'exception.

## À retenir

- Tôt et clair.
- Au mieux pour les itérateurs.
