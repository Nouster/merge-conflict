---
mot: "UPCASTING"
titre: "Upcasting d'événements"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Les événements stockés restent inchangés."
    reponse: vrai
    explication: "La conversion se fait à la lecture."
    phrase: "En chaîne."
  - affirmation: "Upcaster modifie le stockage."
    reponse: faux
    explication: "Il convertit en mémoire."
    phrase: "Réécrire l'historique."
---

## Définition

L'**upcasting** d'événement **convertit un ancien format** à la lecture.

## Analogie

Traduire un vieux formulaire.

## En Java

```java
record V1(int amount) { }
record V2(int amount, String currency) { }
class Upcast { V2 up(V1 e) { return new V2(e.amount(), "EUR"); } }
```

## Pièges courants

- Réécrire l'historique.
- Oublier une version.

## À retenir

- En chaîne.
- Testé.
