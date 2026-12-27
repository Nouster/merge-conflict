---
mot: NEXT
titre: "next"
niveau: 3
voir_aussi: [HASNEXT, ITERATOR]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "`next` lève `NoSuchElementException` à la fin."
    reponse: vrai
    explication: "C'est la règle."
    phrase: "Il avance."
  - affirmation: "`next` ne déplace pas l'itérateur."
    reponse: faux
    explication: "Il avance d'un élément."
    phrase: "Appeler `next` sans vérifier `hasNext`."
---

## Définition

`next` **renvoie l'élément suivant et avance** l'itérateur.

## Analogie

Tourner la page et la lire.

## En Java

```java
class Exemple {
  void exemple() {
    var it = java.util.List.of(1).iterator();
    int v = it.next();
  }
}
```

## Pièges courants

- Appeler `next` sans vérifier `hasNext`.
- Appeler `next` deux fois par tour sans le vouloir.

## À retenir

- Il avance.
- Sans élément : exception.
