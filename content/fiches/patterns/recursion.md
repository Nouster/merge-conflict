---
mot: "RECURSION"
titre: "Récursion"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Sans cas d'arrêt, la pile déborde."
    reponse: vrai
    explication: "`StackOverflowError`."
    phrase: "Cas d'arrêt."
  - affirmation: "Java élimine les appels terminaux."
    reponse: faux
    explication: "Non."
    phrase: "Oublier le cas d'arrêt."
---

## Définition

La **récursion** : une méthode **s'appelle elle-même**.

## Analogie

Des poupées russes.

## En Java

```java
class Fact { long f(int n) { return n <= 1 ? 1 : n * f(n - 1); } }
```

## Pièges courants

- Oublier le cas d'arrêt.
- Profondeurs énormes.

## À retenir

- Cas d'arrêt.
- Pile consommée.
