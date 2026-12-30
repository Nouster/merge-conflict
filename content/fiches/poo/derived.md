---
mot: DERIVED
titre: "Classe dérivée"
niveau: 1
voir_aussi: [BASE, SUBCLASS, EXTENDS]
docs:
  - titre: "The Java Tutorials – Inheritance"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Une classe dérivée reçoit les membres non privés de sa base."
    reponse: vrai
    explication: "C'est l'héritage."
    phrase: "Dérivée = sous-classe."
  - affirmation: "Une classe dérivée ne peut rien ajouter."
    reponse: faux
    explication: "Elle peut ajouter champs et méthodes."
    phrase: "Dériver une classe seulement pour réutiliser une méthode : préférer la composition."
---

## Définition

Une classe dérivée est **une classe qui hérite d'une autre** ; Java dit plutôt sous-classe.

## Analogie

Une recette dérivée : la même base, avec des ajouts.

## En Java

```java
class Vehicule { }
class Velo extends Vehicule { } // classe dérivée
```

## Pièges courants

- Dériver une classe seulement pour réutiliser une méthode : préférer la composition.
- Redéfinir une méthode en changeant le sens attendu.

## À retenir

- Dérivée = sous-classe.
- Elle doit pouvoir remplacer la base.
