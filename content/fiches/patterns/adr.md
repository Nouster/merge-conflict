---
mot: "ADR"
titre: "ADR"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une décision remplacée reste lisible avec son statut."
    reponse: vrai
    explication: "Historique."
    phrase: "Court."
  - affirmation: "Un ADR se réécrit à chaque changement."
    reponse: faux
    explication: "On en ajoute."
    phrase: "L'écrire des mois après."
---

## Définition

Un **ADR** note une **décision d'architecture**, son contexte et ses conséquences.

## Analogie

Le compte rendu d'une réunion.

## En Java

```java
record Adr(int number, String title, String status) { }
```

## Pièges courants

- L'écrire des mois après.
- Le modifier après coup.

## À retenir

- Court.
- Immuable, remplacé.
