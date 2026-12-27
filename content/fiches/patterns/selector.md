---
mot: "SELECTOR"
titre: "Sélecteur"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un selector évite de dupliquer l'état."
    reponse: vrai
    explication: "Il calcule."
    phrase: "Fonction pure."
  - affirmation: "Un selector modifie l'état."
    reponse: faux
    explication: "Il le lit."
    phrase: "Stocker le total dans l'état."
---

## Définition

Un **selector** **calcule une vue** dérivée de l'état.

## Analogie

Une jauge calculée à partir des données.

## En Java

```java
record State(int[] prices) { }
class Select { static int total(State s) { return java.util.Arrays.stream(s.prices()).sum(); } }
```

## Pièges courants

- Stocker le total dans l'état.
- Recalculer lourd sans mémo.

## À retenir

- Fonction pure.
- Dérivé, pas stocké.
