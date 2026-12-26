---
mot: "BLUEPRINT"
titre: "Plan"
niveau: 1
voir_aussi: ["CREATOR", "SINGLETON", "EAGER"]
docs:
  - titre: "Refactoring.Guru – Builder"
    url: https://refactoring.guru/fr/design-patterns/builder
defis:
  - affirmation: "Une classe peut servir à créer de nombreux objets."
    reponse: vrai
    explication: "Comme un plan."
    phrase: "Un plan, plusieurs objets."
  - affirmation: "Un plan n'autorise qu'une seule construction."
    reponse: faux
    explication: "Il se réutilise."
    phrase: "Confondre le plan et l'objet bâti."
---

## Définition

Un **blueprint** est un **plan** à partir duquel on fabrique des objets, comme une classe.

## Analogie

Le plan d'architecte d'une maison.

## En Java

```java
record House(int rooms) { }          // le plan
class Street { House first = new House(4); }   // une maison construite
```

## Pièges courants

- Confondre le plan et l'objet bâti.
- Figer le plan avant de connaître le besoin.

## À retenir

- Un plan, plusieurs objets.
- La classe joue ce rôle.
