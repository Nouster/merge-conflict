---
mot: VARIANTE
titre: Variante
niveau: 1
voir_aussi: [STRATEGIE, ALGORITHME, DECORATEUR]
docs:
  - titre: Refactoring.Guru – Stratégie
    url: https://refactoring.guru/fr/design-patterns/strategy
defis:
  - affirmation: "Chaque nouvelle variante oblige à ajouter un `case` au même `switch`."
    reponse: faux
    explication: "Avec Stratégie, une variante est une nouvelle classe."
    phrase: "Gérer les variantes avec un `switch` qui grossit à chaque nouveauté."
  - affirmation: "Avec Stratégie, ajouter une variante revient à écrire une classe de plus."
    reponse: vrai
    explication: "Le reste du code ne change pas."
    phrase: "Ajouter une variante ne devrait pas modifier le code existant."
---

## Définition

Une **variante** est une **version** d'un même comportement : livraison standard ou express, café nature ou au lait. Plusieurs patrons servent à **ajouter des variantes sans modifier** le code existant (Stratégie, Décorateur, Monteur…).

## Analogie

Une même recette de crêpes : au sucre, au chocolat, à la confiture. La pâte ne change pas.

## En Java

```java
interface Livraison { double prix(double poids); }

// Chaque variante est une classe ; en ajouter une ne touche à rien d'autre
class Standard implements Livraison { public double prix(double p) { return 5; } }
class Express implements Livraison { public double prix(double p) { return 5 + p * 2; } }
class PointRelais implements Livraison { public double prix(double p) { return 3; } }
```

## Pièges courants

- Gérer les variantes avec un `switch` qui grossit à chaque nouveauté.
- Créer une sous-classe pour chaque combinaison de variantes.

## À retenir

- Ajouter une variante ne devrait pas modifier le code existant.
- Stratégie, Décorateur et Monteur gèrent des variantes.
