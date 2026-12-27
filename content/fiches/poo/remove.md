---
mot: REMOVE
titre: "Méthode remove"
niveau: 1
voir_aussi: [LIST, ADD]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "`remove` peut viser une position d'une liste."
    reponse: vrai
    explication: "C'est la forme avec un `int`."
    phrase: "Deux formes sur `List`."
  - affirmation: "Retirer dans un `for-each` est sans risque."
    reponse: faux
    explication: "Cela lève souvent `ConcurrentModificationException`."
    phrase: "Confondre `remove(1)` (position) et la valeur 1."
---

## Définition

`remove` **retire un élément** d'une collection, par valeur ou par position pour une liste.

## Analogie

Rayer une ligne d'une liste de courses.

## En Java

```java
class Exemple {
  void exemple() {
    var n = new java.util.ArrayList<>(java.util.List.of(10, 20, 30));
    n.remove(1);                      // position 1
    n.remove(Integer.valueOf(30));    // valeur 30
  }
}
```

## Pièges courants

- Confondre `remove(1)` (position) et la valeur 1.
- Retirer pendant une boucle `for-each` : une exception survient.

## À retenir

- Deux formes sur `List`.
- Utiliser un `Iterator` pour retirer en parcourant.
