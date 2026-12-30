---
mot: "ABSTRACT"
titre: "abstract"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "On ne peut pas instancier une classe abstraite avec `new`."
    reponse: vrai
    explication: "Il faut une sous-classe."
    phrase: "Une classe abstraite sert de base."
  - affirmation: "Une méthode abstraite a un corps."
    reponse: faux
    explication: "Elle n'en a pas."
    phrase: "Vouloir faire `new` sur la classe abstraite."
---

## Définition

`abstract` marque une classe **non instanciable** ou une méthode **sans corps**.

## Analogie

Un modèle de formulaire à compléter.

## En Java

```java
abstract class Shape {
    abstract double area();   // à écrire dans les sous-classes
}
```

## Pièges courants

- Vouloir faire `new` sur la classe abstraite.
- En créer sans aucune sous-classe prévue.

## À retenir

- Une classe abstraite sert de base.
- Elle peut avoir du code commun.
