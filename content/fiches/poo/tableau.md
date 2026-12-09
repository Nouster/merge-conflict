---
mot: "TABLEAU"
titre: "Tableau"
niveau: 1
voir_aussi: ["INDEX", "LISTE", "ARRAYLIST", "BOUCLE"]
docs:
  - titre: The Java Tutorials – Tableaux
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html
defis:
  - affirmation: "Un tableau grandit tout seul quand on y ajoute un élément."
    reponse: faux
    explication: "Sa taille est fixée à la création ; c'est une liste qui grandit."
    phrase: "Croire qu'il grandit seul : sa taille est fixée, pour une collection qui grandit on prend une `ArrayList`."
  - affirmation: "Les éléments d'un tableau ont tous le même type."
    reponse: vrai
    explication: "Par exemple des `int`, ou des `String`."
    phrase: "Cases de même type, taille fixe."
---

## Définition

Un **tableau** est une suite de **cases de même type**, de **taille fixée** à la création. On accède à chaque case par son **index**, en commençant à 0.

## Analogie

Une boîte d'œufs : douze cases identiques, une place pour chaque œuf, impossible d'en ajouter une treizième.

## En Java

```java
class Demo {
    void exemple() {
        int[] notes = new int[3];   // trois cases, valant 0
        notes[0] = 15;
        notes[2] = 12;
    }
}
```

## Pièges courants

- Croire qu'il grandit seul : sa taille est fixée, pour une collection qui grandit on prend une `ArrayList`.
- Lire `notes[3]` dans un tableau de 3 cases : les index vont de 0 à 2.

## À retenir

- Cases de même type, taille fixe.
- Index à partir de 0.
