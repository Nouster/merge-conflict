---
mot: "ROOT"
titre: "Racine d'agrégat"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La racine vérifie les règles avant de modifier."
    reponse: vrai
    explication: "Invariants."
    phrase: "Invariants dans la racine."
  - affirmation: "Les objets internes se modifient de l'extérieur."
    reponse: faux
    explication: "Non."
    phrase: "Exposer la liste interne."
---

## Définition

La **racine d'agrégat** est la **seule porte** de l'agrégat.

## Analogie

La porte principale.

## En Java

```java
class Order2 { private final java.util.List<String> lines = new java.util.ArrayList<>(); void add(String sku) { if (lines.size() < 10) lines.add(sku); } }
```

## Pièges courants

- Exposer la liste interne.
- Agrégats géants.

## À retenir

- Invariants dans la racine.
- Un dépôt par racine.
