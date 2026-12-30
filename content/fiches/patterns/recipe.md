---
mot: "RECIPE"
titre: "Recette"
niveau: 1
voir_aussi: ["CREATOR", "SINGLETON", "EAGER"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "Deux implémentations d'un même patron peuvent différer."
    reponse: vrai
    explication: "Le contexte change."
    phrase: "Un patron n'est pas une recette."
  - affirmation: "Un patron se copie ligne à ligne."
    reponse: faux
    explication: "Il s'adapte."
    phrase: "Prendre un patron pour une recette à recopier."
---

## Définition

Une **recette** (recipe) est une **suite d'étapes précises** pour un résultat ; un patron, lui, s'adapte.

## Analogie

La recette suivie à la lettre contre le savoir-faire du chef.

## En Java

```java
class Recipe {
    void cook() { boil(); serve(); }   // étapes fixes
    void boil() { }
    void serve() { }
}
```

## Pièges courants

- Prendre un patron pour une recette à recopier.
- Suivre une recette sans comprendre le besoin.

## À retenir

- Un patron n'est pas une recette.
- Il donne une idée à ajuster.
