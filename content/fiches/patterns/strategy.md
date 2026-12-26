---
mot: "STRATEGY"
titre: "Strategy"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Strategy"
    url: https://refactoring.guru/fr/design-patterns/strategy
defis:
  - affirmation: "Une interface fonctionnelle permet d'écrire des stratégies en lambdas."
    reponse: vrai
    explication: "Java le fait avec `Comparator`."
    phrase: "Le contexte ignore l'algorithme."
  - affirmation: "La stratégie impose de modifier le contexte pour chaque algorithme."
    reponse: faux
    explication: "On en ajoute une sans le toucher."
    phrase: "Créer des stratégies pour un seul algorithme."
---

## Définition

La **Strategy** rend des **algorithmes interchangeables** derrière une même interface.

## Analogie

Choisir son moyen de transport pour aller au travail.

## En Java

```java
interface Fare { int price(int km); }
class Ticket {
    int cost(int km, Fare fare) { return fare.price(km); }   // stratégie au choix
}
```

## Pièges courants

- Créer des stratégies pour un seul algorithme.
- Laisser le contexte tester le type de stratégie.

## À retenir

- Le contexte ignore l'algorithme.
- Une lambda suffit souvent.
