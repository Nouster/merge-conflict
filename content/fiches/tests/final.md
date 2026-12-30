---
mot: FINAL
titre: "Mot-clé final"
niveau: 1
voir_aussi: [CLASS, STATIC, METHOD, MOCK]
docs:
  - titre: "Java Tutorials – final"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/final.html
defis:
  - affirmation: "On ne peut pas hériter d'une classe `final`."
    reponse: vrai
    explication: "L'héritage est bloqué."
    phrase: "Une classe `final` ne peut pas avoir de sous-classe."
  - affirmation: "Une liste `final` ne peut plus recevoir d'éléments."
    reponse: faux
    explication: "Seule la référence est figée."
    phrase: "Croire qu'une liste `final` ne peut plus être modifiée : on peut encore y ajouter."
---

## Définition

`final` **interdit de changer** : une variable ne peut plus être réaffectée, une méthode redéfinie, une classe héritée. Il rend les intentions claires et évite des modifications par erreur.

## Analogie

Une inscription gravée dans la pierre : on la lit, on ne la réécrit pas.

## En Java

```java
class Taux {
    static int appliquer(int prix) {
        final int taux = 20; // plus aucune réaffectation
        return prix + prix * taux / 100;
    }
}
```

## Pièges courants

- Croire qu'une liste `final` ne peut plus être modifiée : on peut encore y ajouter.
- Confondre `final` et `finally`.

## À retenir

- `final` empêche la réaffectation.
- Une classe `final` ne peut pas avoir de sous-classe.
