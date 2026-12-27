---
mot: "HEXAGONAL"
titre: "Hexagonale"
niveau: 3
voir_aussi: ["PATTERN", "CLASS"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Le cœur se teste avec de faux adaptateurs."
    reponse: vrai
    explication: "Sans infrastructure."
    phrase: "Cœur indépendant."
  - affirmation: "Le nombre de côtés compte."
    reponse: faux
    explication: "Non."
    phrase: "Faire dépendre le cœur d'un framework."
---

## Définition

L'**architecture hexagonale** isole le **cœur** derrière des **ports**.

## Analogie

Un appareil à prises normalisées.

## En Java

```java
interface Out { void send(String s); }
class Core2 { Core2(Out out) { } }
```

## Pièges courants

- Faire dépendre le cœur d'un framework.
- Ports partout sans besoin.

## À retenir

- Cœur indépendant.
- Adaptateurs dehors.
