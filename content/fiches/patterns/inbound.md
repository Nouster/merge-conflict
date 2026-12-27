---
mot: "INBOUND"
titre: "Port entrant"
niveau: 3
voir_aussi: ["PACKAGE", "PADDING", "LAYERING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un contrôleur est un adaptateur entrant."
    reponse: vrai
    explication: "Il appelle le port."
    phrase: "L'adaptateur appelle."
  - affirmation: "Le port entrant est implémenté par la base."
    reponse: faux
    explication: "La base est côté sortant."
    phrase: "Faire dépendre le port d'un détail web."
---

## Définition

Un **port entrant** est l'interface par laquelle **l'extérieur appelle le cœur**.

## Analogie

Le guichet où les clients se présentent.

## En Java

```java
interface PlaceOrder { void place(String sku); }   // port entrant
```

## Pièges courants

- Faire dépendre le port d'un détail web.
- Y mettre du SQL.

## À retenir

- L'adaptateur appelle.
- Le cœur implémente.
