---
mot: "PRECOND"
titre: "Précondition"
niveau: 3
voir_aussi: ["MUTABLE", "FAILFAST", "INVERSION"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Elle engage l'appelant."
    reponse: vrai
    explication: "La méthode peut refuser l'appel."
    phrase: "En début de méthode."
  - affirmation: "La précondition engage seulement la méthode appelée."
    reponse: faux
    explication: "C'est l'appelant."
    phrase: "Valider trop tard."
---

## Définition

Une **précondition** doit être **vraie avant l'appel**.

## Analogie

Le billet à présenter à l'entrée.

## En Java

```java
class Sq { double root(double x) { if (x < 0) throw new IllegalArgumentException(); return Math.sqrt(x); } }
```

## Pièges courants

- Valider trop tard.
- Confondre avec l'invariant.

## À retenir

- En début de méthode.
- Message clair.
