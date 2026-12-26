---
mot: "PACKAGE"
titre: "Package"
niveau: 3
voir_aussi: ["INBOUND", "PADDING", "LAYERING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une classe sans modificateur n'est visible que dans son package."
    reponse: vrai
    explication: "Encapsulation."
    phrase: "Cohésion par fonction."
  - affirmation: "Un package ne change rien à la visibilité."
    reponse: faux
    explication: "Il la restreint."
    phrase: "Découper uniquement par type technique."
---

## Définition

Un **package** regroupe des classes et forme une **frontière** de visibilité.

## Analogie

Un tiroir étiqueté.

## En Java

```java
class Shop {
    // package com.shop.order : classes d'une même fonction
}
```

## Pièges courants

- Découper uniquement par type technique.
- Créer des cycles entre packages.

## À retenir

- Cohésion par fonction.
- Visibilité `package-private`.
