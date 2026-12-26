---
mot: "FACTORY"
titre: "Fabrique"
niveau: 1
voir_aussi: ["PATTERN", "CLASS"]
docs:
  - titre: "Refactoring.Guru – Factory Method"
    url: https://refactoring.guru/fr/design-patterns/factory-method
defis:
  - affirmation: "Une fabrique permet de changer la classe créée sans toucher aux appelants."
    reponse: vrai
    explication: "Ils voient l'interface."
    phrase: "Le client demande, la fabrique décide."
  - affirmation: "Une fabrique oblige le client à connaître chaque classe concrète."
    reponse: faux
    explication: "Elle les cache."
    phrase: "Créer une fabrique pour chaque `new`."
---

## Définition

Une **fabrique** **crée des objets** à la place de `new`, et cache la classe choisie.

## Analogie

Un guichet qui remet le bon produit.

## En Java

```java
interface Shape { }
class Circle implements Shape { }
class Shapes {
    static Shape of(String k) { return new Circle(); }   // fabrique
}
```

## Pièges courants

- Créer une fabrique pour chaque `new`.
- Accumuler des `if` de création partout.

## À retenir

- Le client demande, la fabrique décide.
- Elle renvoie une interface.
