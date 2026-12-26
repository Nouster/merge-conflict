---
mot: "NAN"
titre: "NaN"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`NaN == NaN` vaut `false`."
    reponse: vrai
    explication: "Il faut `isNaN`."
    phrase: "`NaN != NaN`."
  - affirmation: "Une division de `int` par zéro donne `NaN`."
    reponse: faux
    explication: "Elle lève une exception."
    phrase: "Le comparer avec `==`."
---

## Définition

`NaN` (« not a number ») signale un **calcul flottant indéfini**.

## Analogie

Un résultat « illisible » sur une calculatrice.

## En Java

```java
class Nan {
    boolean bad = Double.isNaN(0.0 / 0.0);   // vrai
}
```

## Pièges courants

- Le comparer avec `==`.
- Le laisser se propager dans les calculs.

## À retenir

- `NaN != NaN`.
- Tester avec `isNaN`.
