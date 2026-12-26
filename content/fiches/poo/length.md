---
mot: LENGTH
titre: "length"
niveau: 1
voir_aussi: [ARRAY, SIZE, STRING]
docs:
  - titre: "The Java Tutorials – Arrays"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html
defis:
  - affirmation: "La taille d'un tableau ne change pas."
    reponse: vrai
    explication: "Elle est fixée à la création."
    phrase: "Champ pour les tableaux."
  - affirmation: "`tableau.length()` compile."
    reponse: faux
    explication: "C'est un champ, sans parenthèses."
    phrase: "Ajouter des parenthèses à `length` sur un tableau."
---

## Définition

`length` donne **la taille d'un tableau**. C'est un champ, sans parenthèses.

## Analogie

La longueur d'une étagère, fixée à sa fabrication.

## En Java

```java
class Exemple {
  void exemple() {
    int[] t = new int[4];
    int n = t.length;            // 4
    int m = "abc".length();      // méthode pour les chaînes
  }
}
```

## Pièges courants

- Ajouter des parenthèses à `length` sur un tableau.
- Lire la case `t[t.length]`.

## À retenir

- Champ pour les tableaux.
- Méthode pour les chaînes.
