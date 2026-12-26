---
mot: "SWITCHES"
titre: "Switchs répétés"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un nouveau cas oblige à modifier tous les switchs répétés."
    reponse: vrai
    explication: "Risque d'oubli."
    phrase: "Un seul endroit sinon."
  - affirmation: "Un unique switch dans une fabrique est un smell grave."
    reponse: faux
    explication: "Il est acceptable."
    phrase: "Ajouter un cas dans cinq fichiers."
---

## Définition

Les **switchs répétés** sur un même code signalent un **type à transformer en classes**.

## Analogie

Cinq guichets avec le même tableau de tri.

## En Java

```java
interface Shape { double area(); }
record Square(double s) implements Shape { public double area() { return s * s; } }   // remplace le switch
```

## Pièges courants

- Ajouter un cas dans cinq fichiers.
- Craindre tout `switch`.

## À retenir

- Un seul endroit sinon.
- Polymorphisme.
