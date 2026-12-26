---
mot: "SIMPLE"
titre: "Simple"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un code simple est plus facile à modifier."
    reponse: vrai
    explication: "Il a moins de pièces."
    phrase: "Le plus simple qui marche."
  - affirmation: "La complexité prouve la qualité."
    reponse: faux
    explication: "Elle coûte."
    phrase: "Confondre simple et court illisible."
---

## Définition

Un code **simple** résout le besoin **sans pièces inutiles**.

## Analogie

Un couteau plutôt qu'un robot pour couper une pomme.

## En Java

```java
class Even {
    boolean isEven(int n) { return n % 2 == 0; }   // direct
}
```

## Pièges courants

- Confondre simple et court illisible.
- Ajouter un patron « au cas où ».

## À retenir

- Le plus simple qui marche.
- La complexité doit se justifier.
