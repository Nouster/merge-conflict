---
mot: "INDEX"
titre: "Index"
niveau: 1
voir_aussi: ["TABLEAU", "LISTE", "BOUCLE"]
docs:
  - titre: The Java Tutorials – Tableaux
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html
defis:
  - affirmation: "Le premier élément d'un tableau est à l'index 1."
    reponse: faux
    explication: "Il est à l'index 0."
    phrase: "Compter à partir de 1 : le premier élément est à l'index 0."
  - affirmation: "Lire un index hors des bornes lève une exception."
    reponse: vrai
    explication: "`ArrayIndexOutOfBoundsException` pour un tableau."
    phrase: "Le dernier est à `length - 1`."
---

## Définition

L'**index** est la **position** d'un élément dans un tableau ou une liste, **à partir de 0**. Dans un tableau de `n` éléments, le dernier a l'index `n - 1`.

## Analogie

Les numéros d'étage d'un immeuble américain ou européen : le rez-de-chaussée est le niveau 0, pas le premier étage.

## En Java

```java
class Demo {
    void exemple() {
        int[] notes = {15, 12, 18};
        int premiere = notes[0];                    // 15
        int derniere = notes[notes.length - 1];     // 18
    }
}
```

## Pièges courants

- Compter à partir de 1 : le premier élément est à l'index 0.
- Parcourir jusqu'à `i <= notes.length` : l'index `length` n'existe pas, il faut `i < notes.length`.

## À retenir

- Commence à 0.
- Le dernier est à `length - 1`.
