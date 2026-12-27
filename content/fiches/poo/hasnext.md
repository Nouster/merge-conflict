---
mot: HASNEXT
titre: "hasNext"
niveau: 2
voir_aussi: [ITERATOR, LOOP]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "`hasNext` ne consomme pas l'élément."
    reponse: vrai
    explication: "Seul `next` avance."
    phrase: "`hasNext` teste, `next` avance."
  - affirmation: "`next` sans élément renvoie `null`."
    reponse: faux
    explication: "Il lève `NoSuchElementException`."
    phrase: "Appeler `next` deux fois pour un seul test."
---

## Définition

`hasNext` répond **s'il reste un élément** à lire dans un itérateur.

## Analogie

Regarder s'il reste une page avant de la tourner.

## En Java

```java
class Exemple {
  void exemple() {
    var it = java.util.List.of("a", "b").iterator();
    while (it.hasNext()) it.next();
  }
}
```

## Pièges courants

- Appeler `next` deux fois pour un seul test.
- Croire que `hasNext` avance l'itérateur.

## À retenir

- `hasNext` teste, `next` avance.
- Il renvoie un booléen.
