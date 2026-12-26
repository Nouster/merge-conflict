---
mot: "CONCRETE"
titre: "Concret"
niveau: 1
voir_aussi: ["CREATOR", "SINGLETON", "EAGER"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "Une classe concrète peut être instanciée avec `new`."
    reponse: vrai
    explication: "Elle est complète."
    phrase: "Concrète : on peut faire `new`."
  - affirmation: "Une classe abstraite est une classe concrète."
    reponse: faux
    explication: "L'abstraite ne s'instancie pas."
    phrase: "Dépendre d'elle partout."
---

## Définition

Une classe **concrète** est **instanciable** : toutes ses méthodes sont écrites.

## Analogie

Le modèle de voiture qu'on peut acheter, pas l'idée de voiture.

## En Java

```java
interface Shape { double area(); }
record Circle(double r) implements Shape {       // classe concrète
    public double area() { return 3.14 * r * r; }
}
```

## Pièges courants

- Dépendre d'elle partout.
- La confondre avec une classe abstraite.

## À retenir

- Concrète : on peut faire `new`.
- Mieux vaut dépendre de l'interface.
