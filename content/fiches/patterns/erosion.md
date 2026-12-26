---
mot: "EROSION"
titre: "Érosion d'architecture"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Des tests de dépendances rendent la dérive visible."
    reponse: vrai
    explication: "Tôt."
    phrase: "Tester les règles."
  - affirmation: "L'architecture reste fidèle toute seule."
    reponse: faux
    explication: "Non."
    phrase: "Ne documenter qu'au début."
---

## Définition

L'**érosion d'architecture** : le code **s'éloigne** de la conception.

## Analogie

Un sentier qui dévie.

## En Java

```java
class Domain { /* importe soudain le web : érosion */ }
```

## Pièges courants

- Ne documenter qu'au début.
- Laisser des exceptions s'accumuler.

## À retenir

- Tester les règles.
- Revoir souvent.
