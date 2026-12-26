---
mot: "PHASER"
titre: "Phaser"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "On peut inscrire ou retirer des participants en cours."
    reponse: vrai
    explication: "`register`."
    phrase: "Étapes."
  - affirmation: "Un Phaser fige le nombre de threads."
    reponse: faux
    explication: "Il varie."
    phrase: "L'utiliser quand un latch suffit."
---

## Définition

Un **Phaser** synchronise des **étapes successives** à participants variables.

## Analogie

Un groupe de randonneurs avec étapes.

## En Java

```java
class Ph { java.util.concurrent.Phaser p = new java.util.concurrent.Phaser(3); }
```

## Pièges courants

- L'utiliser quand un latch suffit.
- Oublier `arriveAndDeregister`.

## À retenir

- Étapes.
- Participants dynamiques.
