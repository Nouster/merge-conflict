---
mot: "PRODUCT"
titre: "Produit"
niveau: 1
voir_aussi: ["CREATOR", "SINGLETON", "EAGER"]
docs:
  - titre: "Refactoring.Guru – Factory Method"
    url: https://refactoring.guru/fr/design-patterns/factory-method
defis:
  - affirmation: "Le client manipule le produit par son interface."
    reponse: vrai
    explication: "La classe concrète reste cachée."
    phrase: "Le client voit l'interface."
  - affirmation: "Le produit est l'objet qui fabrique."
    reponse: faux
    explication: "C'est le créateur."
    phrase: "Confondre produit et créateur."
---

## Définition

Le **produit** est **l'objet construit** par une fabrique ou un monteur.

## Analogie

La pizza qui sort du four.

## En Java

```java
interface Product { String name(); }
class Shop {
    Product create() { return () -> "pizza"; }   // renvoie un produit
}
```

## Pièges courants

- Confondre produit et créateur.
- Exposer la classe concrète.

## À retenir

- Le client voit l'interface.
- La fabrique choisit la classe.
