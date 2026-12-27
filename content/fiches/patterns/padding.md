---
mot: "PADDING"
titre: "Padding"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "LAYERING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Deux variables sur une même ligne de cache ralentissent les cœurs qui les écrivent."
    reponse: vrai
    explication: "Faux partage."
    phrase: "Mesurer avant."
  - affirmation: "Le padding accélère tout programme."
    reponse: faux
    explication: "Il coûte de la mémoire."
    phrase: "L'ajouter sans mesurer."
---

## Définition

Le **padding** ajoute des **octets inutiles** pour séparer des variables sur des lignes de cache.

## Analogie

Des espaces entre deux places de parking.

## En Java

```java
class Counter {
    volatile long value;
    long p1, p2, p3, p4, p5, p6, p7;   // remplissage
}
```

## Pièges courants

- L'ajouter sans mesurer.
- Compter sur un agencement précis.

## À retenir

- Mesurer avant.
- Lutte contre le faux partage.
