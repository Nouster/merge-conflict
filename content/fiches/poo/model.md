---
mot: MODEL
titre: "Modèle"
niveau: 1
voir_aussi: [CLASS, OBJECT]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "Un modèle ne retient que les détails utiles."
    reponse: vrai
    explication: "C'est l'idée d'abstraction."
    phrase: "Un modèle simplifie."
  - affirmation: "Un bon modèle copie toute la réalité."
    reponse: faux
    explication: "Il deviendrait illisible et inutile."
    phrase: "Vouloir décrire tout le réel dans une classe."
---

## Définition

Un modèle est une **représentation simplifiée** d'une réalité, qui ne garde que l'utile. Dans MVC, c'est la partie qui porte **les données et les règles métier**, sans gérer l'écran.

## Analogie

Un plan de métro : faux sur les distances, juste pour voyager.

## En Java

```java
class Livre {
  String titre; // on ignore le poids ou la couleur
  String auteur;
}
```

## Pièges courants

- Vouloir décrire tout le réel dans une classe.
- Mêler l'affichage et les règles métier dans le même objet.

## À retenir

- Un modèle simplifie.
- Il suit le besoin du programme.
