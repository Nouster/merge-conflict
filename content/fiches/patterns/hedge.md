---
mot: "HEDGE"
titre: "Requête couverte"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Elle réduit la latence de queue au prix d'un peu de charge."
    reponse: vrai
    explication: "Mesurer."
    phrase: "Idempotent."
  - affirmation: "Elle convient à tout appel."
    reponse: faux
    explication: "Lectures sûres."
    phrase: "Doubler des écritures."
---

## Définition

La **requête couverte** envoie un **double** si la première traîne.

## Analogie

Appeler un second taxi.

## En Java

```java
class Hedge { long delayMs = 50;   // au-delà : second appel
}
```

## Pièges courants

- Doubler des écritures.
- Lancer sans délai.

## À retenir

- Idempotent.
- Annuler le perdant.
