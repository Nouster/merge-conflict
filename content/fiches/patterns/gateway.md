---
mot: "GATEWAY"
titre: "Passerelle"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une passerelle isole le code d'une API externe."
    reponse: vrai
    explication: "Seule elle la connaît."
    phrase: "Elle cache les détails externes."
  - affirmation: "Une passerelle doit contenir toutes les règles métier."
    reponse: faux
    explication: "Elle relaie."
    phrase: "Y mettre la logique métier."
---

## Définition

Une **passerelle** est un **point d'entrée unique** vers des systèmes externes ou des services.

## Analogie

La réception d'un immeuble qui oriente les visiteurs.

## En Java

```java
interface PaymentGateway {          // le seul accès au prestataire
    boolean charge(int cents);
}
class Shop {
    boolean buy(PaymentGateway g) { return g.charge(500); }
}
```

## Pièges courants

- Y mettre la logique métier.
- En faire un point de panne unique sans redondance.

## À retenir

- Elle cache les détails externes.
- On la remplace par un faux en test.
