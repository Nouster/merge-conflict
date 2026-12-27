---
mot: "ROOTS"
titre: "Racines"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Les autres objets passent par la racine."
    reponse: vrai
    explication: "Elle vérifie les invariants."
    phrase: "La racine protège les règles."
  - affirmation: "On modifie librement les objets internes."
    reponse: faux
    explication: "Via la racine."
    phrase: "Modifier les objets internes en direct."
---

## Définition

Les **aggregate roots** sont les **seules entrées** des agrégats.

## Analogie

La porte principale d'un bâtiment.

## En Java

```java
record OrderLine(String sku) { }
class Order { private final java.util.List<OrderLine> lines = new java.util.ArrayList<>(); void add(String sku) { lines.add(new OrderLine(sku)); } }   // racine
```

## Pièges courants

- Modifier les objets internes en direct.
- Des agrégats géants.

## À retenir

- La racine protège les règles.
- Un dépôt par racine.
