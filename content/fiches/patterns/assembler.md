---
mot: "ASSEMBLER"
titre: "Assembleur"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Il garde le domaine hors du contrat externe."
    reponse: vrai
    explication: "Découplage."
    phrase: "Traduction."
  - affirmation: "L'assembleur persiste les entités."
    reponse: faux
    explication: "Le dépôt le fait."
    phrase: "Mettre le métier dedans."
---

## Définition

Un **assembleur** **construit un DTO** à partir des objets du domaine.

## Analogie

Un monteur de vitrine.

## En Java

```java
record Dto(String name) { }
class Assembler { Dto toDto(String n) { return new Dto(n); } }
```

## Pièges courants

- Mettre le métier dedans.
- Exposer les entités.

## À retenir

- Traduction.
- Sans règles.
