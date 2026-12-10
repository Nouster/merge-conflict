---
mot: ITERATOR
titre: Iterator
niveau: 2
voir_aussi: [COLLECTION, BOUCLE, LISTE, SET]
docs:
  - titre: The Java Tutorials – Itérateurs
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/collection.html
defis:
  - affirmation: "On peut retirer un élément d'une liste pendant un `for` amélioré sans risque."
    reponse: faux
    explication: "Cela lève une `ConcurrentModificationException`."
    phrase: "Modifier la collection avec `remove` pendant un `for each` : exception."
  - affirmation: "`Iterator.remove()` permet de retirer un élément pendant le parcours."
    reponse: vrai
    explication: "C'est la façon sûre de supprimer en parcourant."
    phrase: "`hasNext` puis `next`."
---

## Définition

Un **`Iterator`** est un objet qui **parcourt une collection** élément par élément : `hasNext()` demande s'il en reste, `next()` donne le suivant. La boucle « for each » l'utilise en coulisses.

## Analogie

Un marque-page qui avance dans un livre.

## En Java

```java
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

class Demo {
    void exemple() {
        List<Integer> nombres = new ArrayList<>(List.of(1, 2, 3, 4));
        Iterator<Integer> it = nombres.iterator();
        while (it.hasNext()) {
            if (it.next() % 2 == 0) {
                it.remove();            // suppression sûre
            }
        }
    }
}
```

## Pièges courants

- Modifier la collection avec `remove` pendant un `for each` : exception.
- Appeler `next()` sans avoir testé `hasNext()` : `NoSuchElementException`.

## À retenir

- `hasNext` puis `next`.
- `remove` de l'itérateur est la bonne façon de supprimer.
