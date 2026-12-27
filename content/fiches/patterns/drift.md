---
mot: "DRIFT"
titre: "Dérive"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un contrôleur réconcilie l'état réel avec l'état voulu."
    reponse: vrai
    explication: "En continu."
    phrase: "Comparer."
  - affirmation: "La dérive se corrige seule sans rien."
    reponse: faux
    explication: "Non."
    phrase: "Corriger à la main en prod."
---

## Définition

La **dérive** : l'état réel **s'écarte** de la configuration voulue.

## Analogie

Un bateau qui dévie.

## En Java

```java
record Desired(int replicas) { }
record Actual(int replicas) { }
```

## Pièges courants

- Corriger à la main en prod.
- Ne rien comparer.

## À retenir

- Comparer.
- Réconcilier.
