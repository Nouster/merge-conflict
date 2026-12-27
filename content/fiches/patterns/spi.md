---
mot: "SPI"
titre: "SPI"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Le framework appelle les implémentations du SPI."
    reponse: vrai
    explication: "Pas l'inverse."
    phrase: "Le fournisseur implémente."
  - affirmation: "Un SPI est seulement appelé par les utilisateurs."
    reponse: faux
    explication: "Ils l'implémentent."
    phrase: "Le confondre avec l'API."
---

## Définition

Un **SPI** est une **interface à implémenter** par des fournisseurs.

## Analogie

Le gabarit d'une prise que les fabricants suivent.

## En Java

```java
interface Codec { String encode(String s); }   // SPI : d'autres l'implémentent
```

## Pièges courants

- Le confondre avec l'API.
- Changer le contrat sans versionner.

## À retenir

- Le fournisseur implémente.
- `ServiceLoader` découvre.
