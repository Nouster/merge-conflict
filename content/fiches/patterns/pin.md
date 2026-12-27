---
mot: "PIN"
titre: "Épingler"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une version flottante peut changer le build sans prévenir."
    reponse: vrai
    explication: "D'un jour à l'autre."
    phrase: "Reproductible."
  - affirmation: "Épingler interdit toute mise à jour."
    reponse: faux
    explication: "On la met à jour exprès."
    phrase: "Utiliser des intervalles flottants."
---

## Définition

**Épingler** une version **la fixe** pour des builds reproductibles.

## Analogie

Noter la référence exacte d'une pièce.

## En Java

```java
class Deps {
    String junit = "5.10.2";   // version fixée
}
```

## Pièges courants

- Utiliser des intervalles flottants.
- Ne jamais mettre à jour.

## À retenir

- Reproductible.
- Mettre à jour exprès.
