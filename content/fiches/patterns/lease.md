---
mot: "LEASE"
titre: "Bail"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un bail expiré libère le droit même si le détenteur est mort."
    reponse: vrai
    explication: "Automatique."
    phrase: "Expiration."
  - affirmation: "Un bail est permanent."
    reponse: faux
    explication: "Il expire."
    phrase: "Ne jamais renouveler."
---

## Définition

Un **bail** donne un droit **pour une durée limitée**.

## Analogie

La location d'un appartement.

## En Java

```java
class Lease { long until; boolean valid(long now) { return now < until; } }
```

## Pièges courants

- Ne jamais renouveler.
- Se croire détenteur après une pause.

## À retenir

- Expiration.
- Renouveler.
