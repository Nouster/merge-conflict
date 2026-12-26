---
mot: "EVENTUAL"
titre: "Cohérence à terme"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Juste après une écriture, une lecture peut être ancienne."
    reponse: vrai
    explication: "Sans erreur."
    phrase: "Convergence."
  - affirmation: "À terme signifie jamais."
    reponse: faux
    explication: "Cela finit par arriver."
    phrase: "La supposer instantanée."
---

## Définition

La **cohérence à terme** : les copies **convergent plus tard**.

## Analogie

Des horloges mises à l'heure une à une.

## En Java

```java
record Version(long n) { }   // les répliques rattrapent
```

## Pièges courants

- La supposer instantanée.
- Ignorer les conflits.

## À retenir

- Convergence.
- Montrer l'état en cours.
