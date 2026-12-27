---
mot: "RICH"
titre: "Modèle riche"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un modèle riche refuse lui-même les états invalides."
    reponse: vrai
    explication: "Dans ses méthodes."
    phrase: "Règles près des données."
  - affirmation: "Un modèle riche n'a que des getters."
    reponse: faux
    explication: "Il a du comportement."
    phrase: "Tout mettre dans les services."
---

## Définition

Un **modèle riche** porte **ses règles** avec ses données.

## Analogie

Un employé qui connaît son métier.

## En Java

```java
class Order4 { private boolean paid; void pay() { if (paid) throw new IllegalStateException(); paid = true; } }
```

## Pièges courants

- Tout mettre dans les services.
- Exposer des setters.

## À retenir

- Règles près des données.
- Invariants protégés.
