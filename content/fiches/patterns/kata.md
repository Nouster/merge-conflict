---
mot: "KATA"
titre: "Kata"
niveau: 3
voir_aussi: ["DATACLASS", "SEAM", "HARDCODE"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Refaire le même kata avec une contrainte nouvelle fait progresser."
    reponse: vrai
    explication: "Sur la forme."
    phrase: "La pratique."
  - affirmation: "Un kata sert à livrer une fonctionnalité."
    reponse: faux
    explication: "C'est un entraînement."
    phrase: "Chercher à finir vite."
---

## Définition

Un **kata** est un **exercice répété** pour progresser.

## Analogie

Les gammes d'un musicien.

## En Java

```java
class Kata { String fizz(int n) { return n % 3 == 0 ? "Fizz" : String.valueOf(n); } }
```

## Pièges courants

- Chercher à finir vite.
- Ne jamais varier les contraintes.

## À retenir

- La pratique.
- Le refactoring.
