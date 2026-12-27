---
mot: "STREAMS"
titre: "Kafka Streams"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Kafka Streams ne demande pas de cluster de calcul dédié."
    reponse: vrai
    explication: "Il tourne dans l'application."
    phrase: "Bibliothèque."
  - affirmation: "Il exige un cluster séparé."
    reponse: faux
    explication: "Non."
    phrase: "Oublier l'état et les partitions."
---

## Définition

**Kafka Streams** est une **bibliothèque** pour traiter des topics dans l'application.

## Analogie

Un atelier sur le tapis.

## En Java

```java
class Kstream { /* builder.stream("in").mapValues(...).to("out") */ }
```

## Pièges courants

- Oublier l'état et les partitions.
- Le prendre pour un serveur.

## À retenir

- Bibliothèque.
- État local.
