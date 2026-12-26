---
mot: "MVP"
titre: "MVP"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "La vue passive ne fait qu'afficher ce que le présentateur lui donne."
    reponse: vrai
    explication: "Elle se simplifie."
    phrase: "Vue passive."
  - affirmation: "La vue MVP interroge la base."
    reponse: faux
    explication: "Le présentateur pilote."
    phrase: "Laisser de la logique dans la vue."
---

## Définition

**MVP** sépare **Modèle, Vue passive et Présentateur**.

## Analogie

Un marionnettiste et sa marionnette.

## En Java

```java
interface View { void show(String t); }
class Presenter { Presenter(View v) { v.show("ok"); } }
```

## Pièges courants

- Laisser de la logique dans la vue.
- Présentateur géant.

## À retenir

- Vue passive.
- Testable.
