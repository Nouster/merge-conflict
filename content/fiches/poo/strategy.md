---
mot: STRATEGY
titre: Strategy
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Strategy
  url: https://refactoring.guru/design-patterns/strategy
defis:
- affirmation: Avec Strategy, on change d'algorithme sans modifier la classe qui l'appelle.
  reponse: vrai
  explication: L'algorithme est choisi de l'extérieur.
  phrase: L'algorithme est choisi de l'extérieur.
- affirmation: Strategy consiste à enchaîner des if sur le type dans la classe appelante.
  reponse: faux
  explication: Passer un objet qui porte la règle.
  phrase: 'Empiler des if par type de remise : passer un objet qui porte la règle.'
---

## Définition

Patron qui **place chaque algorithme dans un objet interchangeable**. On change de comportement sans modifier la classe qui l'utilise.

## Analogie

Pour aller au travail : vélo, bus ou marche, le trajet visé reste le même.

## En Java

```java
interface Remise { int appliquer(int prix); }
class Panier {
    int total(int prix, Remise r) { return r.appliquer(prix); } // algorithme reçu
}
class Demo {
    int tester() { return new Panier().total(100, p -> p - 10); }
}
```

## Pièges courants

- Empiler des if par type de remise : passer un objet qui porte la règle.
- Créer une classe pour chaque règle d'une ligne : une lambda suffit souvent.

## À retenir

- L'algorithme est choisi de l'extérieur.
- Une interface commune rend les choix interchangeables.
