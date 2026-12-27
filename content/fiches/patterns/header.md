---
mot: "HEADER"
titre: "En-tête"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Les en-têtes de trace se propagent entre services."
    reponse: vrai
    explication: "Corrélation."
    phrase: "Métadonnées."
  - affirmation: "Un en-tête remplace le corps."
    reponse: faux
    explication: "Il l'accompagne."
    phrase: "Y mettre des données métier volumineuses."
---

## Définition

Un **en-tête** porte des **métadonnées** d'un message.

## Analogie

La mention en haut d'une lettre.

## En Java

```java
record Headers(String traceId, String idempotencyKey) { }
```

## Pièges courants

- Y mettre des données métier volumineuses.
- Faire confiance sans vérifier.

## À retenir

- Métadonnées.
- Propagation.
