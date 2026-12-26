---
mot: "DATA"
titre: "Données"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un record Java sert à porter des données immuables."
    reponse: vrai
    explication: "Ses composants sont finaux."
    phrase: "Un record porte des données."
  - affirmation: "Les champs d'un record se réaffectent librement."
    reponse: faux
    explication: "Ils sont `final`."
    phrase: "Disperser les données et les règles qui les protègent."
---

## Définition

Les **données** sont les **informations** que le programme traite, distinctes du comportement.

## Analogie

Les ingrédients, à côté de la recette.

## En Java

```java
record Book(String title, int year) { }   // des données et rien d'autre
```

## Pièges courants

- Disperser les données et les règles qui les protègent.
- Exposer des structures modifiables.

## À retenir

- Un record porte des données.
- Elles doivent rester cohérentes.
