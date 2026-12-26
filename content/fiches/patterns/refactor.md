---
mot: "REFACTOR"
titre: "Refactoriser"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Les tests permettent de vérifier que rien n'a changé."
    reponse: vrai
    explication: "Ils servent de filet."
    phrase: "Comportement identique."
  - affirmation: "Refactoriser ajoute des fonctionnalités."
    reponse: faux
    explication: "Le comportement reste."
    phrase: "Ajouter une fonction en même temps."
---

## Définition

**Refactoriser**, c'est **améliorer la structure** du code **sans changer son comportement**.

## Analogie

Ranger un atelier sans changer ce qu'il produit.

## En Java

```java
class Total {
    int of(int[] v) { return java.util.Arrays.stream(v).sum(); }   // même résultat, plus clair
}
```

## Pièges courants

- Ajouter une fonction en même temps.
- Refactoriser sans tests.

## À retenir

- Comportement identique.
- Par petits pas testés.
