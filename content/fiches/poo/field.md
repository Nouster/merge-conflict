---
mot: FIELD
titre: "Champ"
niveau: 1
voir_aussi: [VARIABLE, ATTRIBUTE, CLASS]
docs:
  - titre: "The Java Tutorials – Variables"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html
defis:
  - affirmation: "Un champ reçoit une valeur par défaut."
    reponse: vrai
    explication: "Par exemple 0 pour un `int`."
    phrase: "Déclaré dans la classe."
  - affirmation: "Un champ disparaît à la fin de chaque méthode."
    reponse: faux
    explication: "Il vit avec l'objet."
    phrase: "Confondre champ et variable locale : le champ a une valeur par défaut."
---

## Définition

Un champ est une **variable déclarée dans une classe**, hors des méthodes. Il appartient à l'objet, ou à la classe s'il est `static`.

## Analogie

Une ligne d'une fiche d'identité : chaque fiche a sa propre valeur.

## En Java

```java
class Joueur {
  private int points; // champ
  void gagner() { points++; }
}
```

## Pièges courants

- Confondre champ et variable locale : le champ a une valeur par défaut.
- Laisser un champ `public` modifiable par tout le monde.

## À retenir

- Déclaré dans la classe.
- Vit aussi longtemps que l'objet.
