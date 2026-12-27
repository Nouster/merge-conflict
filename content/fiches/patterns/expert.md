---
mot: "EXPERT"
titre: "Expert en information"
niveau: 3
voir_aussi: ["MUTABLE", "PRECOND", "FAILFAST"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Ce principe réduit le couplage."
    reponse: vrai
    explication: "Moins de getters."
    phrase: "Données et calcul ensemble."
  - affirmation: "L'expert doit être un service central."
    reponse: faux
    explication: "Celui qui a les données."
    phrase: "Tout centraliser ailleurs."
---

## Définition

**Information Expert** : donner la tâche à **qui détient les données**.

## Analogie

Le bibliothécaire sait où est le livre.

## En Java

```java
record Cart2(java.util.List<Integer> prices) { int total() { return prices.stream().mapToInt(i -> i).sum(); } }
```

## Pièges courants

- Tout centraliser ailleurs.
- Surcharger l'expert.

## À retenir

- Données et calcul ensemble.
- GRASP.
