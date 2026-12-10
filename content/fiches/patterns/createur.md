---
mot: CREATEUR
titre: Créateur (méthode de fabrique)
niveau: 1
voir_aussi: [FABRIQUE, CONCRET, MONTEUR]
docs:
  - titre: Refactoring.Guru – Fabrique
    url: https://refactoring.guru/fr/design-patterns/factory-method
defis:
  - affirmation: "Le créateur sait exactement quelle classe concrète il fabrique."
    reponse: faux
    explication: "Il déclare la méthode ; ses sous-classes choisissent."
    phrase: "Le créateur déclare la méthode de fabrique ; ses sous-classes choisissent la classe."
  - affirmation: "Le créateur peut utiliser le produit sans connaître sa classe concrète."
    reponse: vrai
    explication: "Il ne connaît que l'interface."
    phrase: "Le créateur utilise le produit sans connaître sa classe concrète."
---

## Définition

Dans la **méthode de fabrique**, le **créateur** est la classe qui **déclare** `creerProduit()` et s'en sert, sans dire quelle classe créer. Ce sont ses **sous-classes** qui choisissent. Le Monteur, qui assemble un objet pas à pas, est un autre créateur.

## Analogie

Un chef de cuisine qui écrit « dessert du jour » sur la carte : chaque pâtissier décide lequel.

## En Java

```java
interface Transport { void livrer(); }

abstract class Logistique {   // le créateur
    abstract Transport creerTransport();
    void planifier() { creerTransport().livrer(); }   // l'utilise sans le connaître
}

class LogistiqueRoute extends Logistique {
    Transport creerTransport() { return () -> System.out.println("camion"); }
}
```

## Pièges courants

- Mettre des `if` sur le type dans le créateur : c'est le rôle des sous-classes.
- Confondre le créateur (qui déclare) et le produit (qui est créé).

## À retenir

- Le créateur déclare la méthode de fabrique ; ses sous-classes choisissent la classe.
- Le créateur utilise le produit sans connaître sa classe concrète.
