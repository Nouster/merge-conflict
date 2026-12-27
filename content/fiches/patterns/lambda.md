---
mot: "LAMBDA"
titre: "Lambda"
niveau: 2
voir_aussi: ["ORIGIN", "ACCEPT", "PREDICATE"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Une lambda ne peut capturer qu'une variable effectivement finale."
    reponse: vrai
    explication: "Elle est figée."
    phrase: "Interface fonctionnelle."
  - affirmation: "Une lambda peut modifier les variables locales."
    reponse: faux
    explication: "Non."
    phrase: "Lambdas longues."
---

## Définition

Une **lambda** est une **fonction anonyme** courte.

## Analogie

Une consigne sur un post-it.

## En Java

```java
class Fn {
    java.util.function.IntUnaryOperator dbl = x -> x * 2;   // lambda
}
```

## Pièges courants

- Lambdas longues.
- Capturer une variable modifiée.

## À retenir

- Interface fonctionnelle.
- Variables effectivement finales.
