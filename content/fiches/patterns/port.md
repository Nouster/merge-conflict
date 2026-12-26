---
mot: "PORT"
titre: "Port"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un port permet de remplacer la technologie sans toucher au cœur."
    reponse: vrai
    explication: "On change d'adaptateur."
    phrase: "Le cœur définit le port."
  - affirmation: "Un port est une classe de base de données."
    reponse: faux
    explication: "C'est une interface."
    phrase: "Y mettre des détails d'une technologie."
---

## Définition

En architecture hexagonale, un **port** est une **interface** par laquelle le cœur parle au dehors.

## Analogie

Une prise sur un appareil : on y branche un adaptateur.

## En Java

```java
interface PaymentPort { boolean pay(int cents); }   // port
class FakePayment implements PaymentPort {          // adaptateur de test
    public boolean pay(int cents) { return true; }
}
```

## Pièges courants

- Y mettre des détails d'une technologie.
- Créer un port par méthode.

## À retenir

- Le cœur définit le port.
- Les adaptateurs s'y branchent.
