---
mot: ITERATEUR
titre: Itérateur
niveau: 1
voir_aussi: [COMPOSITE, STRUCTURE, VISITEUR]
docs:
  - titre: Refactoring.Guru – Itérateur
    url: https://refactoring.guru/fr/design-patterns/iterator
  - titre: Javadoc – Iterator
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Iterator.html
defis:
  - affirmation: "On peut supprimer un élément de la collection pendant un for-each sans risque."
    reponse: faux
    explication: "`ConcurrentModificationException` ; il faut `iterator.remove()`."
    phrase: "Modifier la collection pendant le parcours : `ConcurrentModificationException`."
  - affirmation: "Une classe `Iterable` peut être parcourue avec une boucle for-each."
    reponse: vrai
    explication: "`Iterable` + `Iterator` = for-each."
    phrase: "`Iterable` + `Iterator` = boucle `for-each`."
---

## Définition

L'**Itérateur** permet de **parcourir** une collection élément par élément sans connaître sa structure interne (tableau, liste chaînée, arbre…). En Java, une classe qui implémente `Iterable` fournit un `Iterator` (`hasNext()`, `next()`), et devient utilisable dans une boucle `for-each`.

## Analogie

Un audioguide de musée : il vous emmène d'une œuvre à la suivante, sans que vous ayez besoin du plan des salles.

## En Java

```java
import java.util.Iterator;
import java.util.NoSuchElementException;

class Intervalle implements Iterable<Integer> {
    private final int debut, fin;

    Intervalle(int debut, int fin) {
        this.debut = debut;
        this.fin = fin;
    }

    @Override
    public Iterator<Integer> iterator() {
        return new Iterator<>() {
            private int courant = debut;

            public boolean hasNext() { return courant <= fin; }

            public Integer next() {
                if (!hasNext()) throw new NoSuchElementException();
                return courant++;
            }
        };
    }
}

// for (int i : new Intervalle(1, 5)) System.out.println(i);
```

## Pièges courants

- Modifier la collection pendant le parcours : `ConcurrentModificationException`.
- Appeler `next()` sans vérifier `hasNext()`.
- Exposer la structure interne (le tableau) au lieu d'un itérateur.

## À retenir

- `Iterable` + `Iterator` = boucle `for-each`.
- Le parcours est séparé de la structure.
- Utiliser `iterator.remove()` pour supprimer pendant le parcours.
