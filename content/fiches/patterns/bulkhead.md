---
mot: "BULKHEAD"
titre: "Cloison"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un service lent n'épuise que son compartiment."
    reponse: vrai
    explication: "Les autres continuent."
    phrase: "Isolation."
  - affirmation: "Sans cloison, les pannes restent isolées."
    reponse: faux
    explication: "Elles se propagent."
    phrase: "Un seul pool pour tout."
---

## Définition

La **cloison** **isole les ressources** par dépendance pour limiter la propagation.

## Analogie

Les compartiments d'un navire.

## En Java

```java
class Pools {
    java.util.concurrent.Semaphore payments = new java.util.concurrent.Semaphore(5);
    java.util.concurrent.Semaphore search = new java.util.concurrent.Semaphore(5);   // isolés
}
```

## Pièges courants

- Un seul pool pour tout.
- Cloisonner trop finement.

## À retenir

- Isolation.
- Une panne reste locale.
