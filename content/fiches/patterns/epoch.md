---
mot: "EPOCH"
titre: "Époque"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un message d'une époque ancienne doit être refusé."
    reponse: vrai
    explication: "Il vient d'un ex-leader."
    phrase: "Toujours croissant."
  - affirmation: "L'époque diminue après une élection."
    reponse: faux
    explication: "Elle augmente."
    phrase: "Réutiliser un numéro."
---

## Définition

Une **époque** est un **numéro croissant** qui permet de rejeter d'anciens leaders.

## Analogie

Le millésime d'un badge.

## En Java

```java
class Term { long current; boolean accept(long t) { if (t < current) return false; current = t; return true; } }
```

## Pièges courants

- Réutiliser un numéro.
- L'ignorer côté récepteur.

## À retenir

- Toujours croissant.
- Rejeter l'ancien.
