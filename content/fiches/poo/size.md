---
mot: SIZE
titre: "Méthode size"
niveau: 1
voir_aussi: [LIST, LENGTH, ADD]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "`size()` compte les éléments présents."
    reponse: vrai
    explication: "C'est le contrat de `Collection`."
    phrase: "`size()` pour les collections."
  - affirmation: "Une liste expose un champ `length`."
    reponse: faux
    explication: "`length` existe sur les tableaux, pas sur les listes."
    phrase: "Écrire `liste.length` : les listes ont la méthode `size()`."
---

## Définition

`size()` renvoie **le nombre d'éléments** présents dans une collection. La liste grandit et rétrécit, la valeur suit.

## Analogie

Le compteur à l'entrée d'une salle : il indique les personnes présentes, pas le nombre de chaises.

## En Java

```java
class Exemple {
  void exemple() {
    var courses = new java.util.ArrayList<String>();
    courses.add("pain");
    int n = courses.size(); // 1
  }
}
```

## Pièges courants

- Écrire `liste.length` : les listes ont la méthode `size()`.
- Parcourir jusqu'à `i <= size()` : la dernière position valide est `size() - 1`.

## À retenir

- `size()` pour les collections.
- `length` pour les tableaux.
