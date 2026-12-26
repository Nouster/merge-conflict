---
mot: "CREATOR"
titre: "Créateur"
niveau: 1
voir_aussi: ["SINGLETON", "EAGER", "CLONING"]
docs:
  - titre: "Refactoring.Guru – Factory Method"
    url: https://refactoring.guru/fr/design-patterns/factory-method
defis:
  - affirmation: "La sous-classe choisit quel produit construire."
    reponse: vrai
    explication: "Elle redéfinit la méthode de fabrique."
    phrase: "Le créateur déclare, la sous-classe décide."
  - affirmation: "Le créateur est l'objet fabriqué."
    reponse: faux
    explication: "L'objet fabriqué est le produit."
    phrase: "Confondre créateur et produit."
---

## Définition

Dans la **méthode de fabrique**, le **créateur** déclare la méthode qui construit un objet ; ses sous-classes choisissent la classe concrète.

## Analogie

Une chaîne de pizzerias : la maison mère fixe la commande, chaque ville fait sa recette.

## En Java

```java
abstract class Dialog {
    abstract Runnable button();        // méthode de fabrique
    void open() { button().run(); }
}
class WebDialog extends Dialog {
    Runnable button() { return () -> System.out.println("web"); }
}
```

## Pièges courants

- Confondre créateur et produit.
- Créer le produit directement dans la classe de base avec `new`.

## À retenir

- Le créateur déclare, la sous-classe décide.
- Il utilise le produit par son interface.
