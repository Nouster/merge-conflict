---
mot: "OFFSET"
titre: "Offset"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Valider avant de traiter peut perdre un message au crash."
    reponse: vrai
    explication: "Ordre des étapes."
    phrase: "Par partition."
  - affirmation: "L'offset est global au cluster."
    reponse: faux
    explication: "Par partition."
    phrase: "Valider avant de traiter."
---

## Définition

L'**offset** est la **position** d'un message ou d'une ligne dans une suite.

## Analogie

Le marque-page.

## En Java

```java
class Cursor { long offset; void advance() { offset++; } }
```

## Pièges courants

- Valider avant de traiter.
- Paginer très loin par offset.

## À retenir

- Par partition.
- Valider après traitement.
