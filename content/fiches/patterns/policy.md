---
mot: "POLICY"
titre: "Politique"
niveau: 3
voir_aussi: ["MUTABLE", "PRECOND", "FAILFAST"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Changer de politique ne change pas le code appelant."
    reponse: vrai
    explication: "Strategy."
    phrase: "Injectable."
  - affirmation: "Une politique est toujours codée en dur."
    reponse: faux
    explication: "Elle s'injecte."
    phrase: "Coder la règle dans des `if` éparpillés."
---

## Définition

Une **politique** est une **règle de décision** remplaçable.

## Analogie

Le règlement intérieur.

## En Java

```java
interface RetryPolicy { boolean retry(int attempt); }
```

## Pièges courants

- Coder la règle dans des `if` éparpillés.
- Politiques qui se contredisent.

## À retenir

- Injectable.
- Testable.
