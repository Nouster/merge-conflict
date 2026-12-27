---
mot: "CHOREOGRAPHY"
titre: "Chorégraphie"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Sans orchestrateur, aucun service ne connaît tout le processus."
    reponse: vrai
    explication: "Il émerge."
    phrase: "Couplage faible."
  - affirmation: "La chorégraphie a un chef central."
    reponse: faux
    explication: "C'est l'orchestration."
    phrase: "Événements en boucle."
---

## Définition

La **chorégraphie** : chaque service **réagit aux événements**, sans coordinateur.

## Analogie

Des danseurs qui se suivent.

## En Java

```java
interface OnOrderPaid { void reserveStock(long orderId); }
```

## Pièges courants

- Événements en boucle.
- Perdre la vue d'ensemble.

## À retenir

- Couplage faible.
- Tracer le flux.
