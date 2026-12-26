---
mot: "TOPIC"
titre: "Topic"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Plusieurs groupes de consommateurs lisent le même topic."
    reponse: vrai
    explication: "Chacun tout."
    phrase: "Partitionné."
  - affirmation: "Un message n'est lu que par un groupe."
    reponse: faux
    explication: "Chaque groupe le lit."
    phrase: "Un topic fourre-tout."
---

## Définition

Un **topic** est un **canal** de publication suivi par des abonnés.

## Analogie

Une rubrique de journal.

## En Java

```java
record Event(String topic, String payload) { }
```

## Pièges courants

- Un topic fourre-tout.
- Aucun contrat.

## À retenir

- Partitionné.
- Plusieurs groupes.
