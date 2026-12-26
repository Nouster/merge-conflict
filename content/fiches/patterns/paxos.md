---
mot: "PAXOS"
titre: "Paxos"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Il permet de s'accorder malgré des pannes."
    reponse: vrai
    explication: "Avec une majorité."
    phrase: "Majorité."
  - affirmation: "Paxos fonctionne sans aucun quorum."
    reponse: faux
    explication: "Non."
    phrase: "L'implémenter à la légère."
---

## Définition

**Paxos** est un **algorithme de consensus** ancien et subtil.

## Analogie

Une assemblée aux votes difficiles.

## En Java

```java
class Proposal { long number; String value; }
```

## Pièges courants

- L'implémenter à la légère.
- Ignorer les pannes.

## À retenir

- Majorité.
- Numéros croissants.
