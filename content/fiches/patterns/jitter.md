---
mot: "JITTER"
titre: "Gigue"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le hasard étale les reprises dans le temps."
    reponse: vrai
    explication: "Moins de pics."
    phrase: "Avec backoff."
  - affirmation: "La gigue supprime le délai."
    reponse: faux
    explication: "Elle le varie."
    phrase: "Reprises synchronisées."
---

## Définition

La **gigue** ajoute du **hasard aux délais** de reprise.

## Analogie

Ne pas tous sonner à la même heure.

## En Java

```java
class Back { long delay(int n) { return (long) ((1 << n) * 100 * Math.random()); } }
```

## Pièges courants

- Reprises synchronisées.
- Aucune limite.

## À retenir

- Avec backoff.
- Plafond.
