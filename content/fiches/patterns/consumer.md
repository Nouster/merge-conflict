---
mot: "CONSUMER"
titre: "Consommateur"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un `Consumer` Java accepte une valeur sans rien renvoyer."
    reponse: vrai
    explication: "Effet de bord."
    phrase: "Idempotent."
  - affirmation: "Un `Consumer` renvoie une valeur."
    reponse: faux
    explication: "Non."
    phrase: "Traiter sans idempotence."
---

## Définition

Un **consommateur** **lit et traite** des messages ou des valeurs.

## Analogie

Le lecteur d'un journal.

## En Java

```java
class Print { java.util.function.Consumer<String> out = System.out::println; }
```

## Pièges courants

- Traiter sans idempotence.
- Aller plus lentement que la source sans limite.

## À retenir

- Idempotent.
- Suivre le retard.
