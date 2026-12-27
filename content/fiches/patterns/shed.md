---
mot: "SHED"
titre: "Délestage"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Refuser tôt coûte moins que répondre trop tard."
    reponse: vrai
    explication: "Ressources préservées."
    phrase: "Priorités."
  - affirmation: "Tout accepter est toujours mieux."
    reponse: faux
    explication: "Non."
    phrase: "Accepter puis expirer."
---

## Définition

Le **délestage** **rejette une partie** de la charge pour protéger le reste.

## Analogie

Le videur quand la salle est pleine.

## En Java

```java
class Shed { int inFlight; boolean accept() { return inFlight < 100; } }
```

## Pièges courants

- Accepter puis expirer.
- Rejeter au hasard les paiements.

## À retenir

- Priorités.
- Vite.
