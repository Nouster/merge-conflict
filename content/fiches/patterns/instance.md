---
mot: "INSTANCE"
titre: "Instance"
niveau: 1
voir_aussi: ["CREATOR", "SINGLETON", "EAGER"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "Deux instances d'une classe ont des états indépendants."
    reponse: vrai
    explication: "Chacune a ses champs."
    phrase: "`new` crée une instance."
  - affirmation: "Une classe est la même chose que son instance."
    reponse: faux
    explication: "La classe est le modèle."
    phrase: "Confondre la classe et l'objet."
---

## Définition

Une **instance** est un **objet concret créé à partir d'une classe**.

## Analogie

Une maison bâtie d'après un plan.

## En Java

```java
class Dog { }
class Kennel {
    Dog rex = new Dog();   // une instance de Dog
}
```

## Pièges courants

- Confondre la classe et l'objet.
- Comparer deux instances avec `==` pour leur contenu.

## À retenir

- `new` crée une instance.
- Chaque instance a son état.
