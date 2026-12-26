---
mot: "MOVE"
titre: "Déplacer"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Rapprocher une méthode de ses données réduit le couplage."
    reponse: vrai
    explication: "Moins d'aller-retours."
    phrase: "Données et traitement ensemble."
  - affirmation: "Déplacer une méthode change son résultat."
    reponse: faux
    explication: "Le comportement reste."
    phrase: "Déplacer sans vérifier les appelants."
---

## Définition

**Déplacer** une méthode la met **près des données** qu'elle utilise.

## Analogie

Ranger le sel dans la cuisine.

## En Java

```java
record Cart(int items) {
    boolean isEmpty() { return items == 0; }   // méthode déplacée ici
}
```

## Pièges courants

- Déplacer sans vérifier les appelants.
- Déplacer une méthode qui sert plusieurs objets.

## À retenir

- Données et traitement ensemble.
- Le couplage baisse.
