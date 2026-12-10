---
mot: SUIVANT
titre: Élément suivant (next)
niveau: 1
voir_aussi: [ITERATEUR, PARCOURS]
docs:
  - titre: Documentation Java – Iterator
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Iterator.html
defis:
  - affirmation: "`next()` renvoie `null` quand il n'y a plus d'élément."
    reponse: faux
    explication: "Il lève une `NoSuchElementException`."
    phrase: "Appeler `next()` sans vérifier `hasNext()` : `NoSuchElementException` à la fin."
  - affirmation: "On appelle `hasNext()` avant `next()`."
    reponse: vrai
    explication: "Pour savoir s'il en reste."
    phrase: "On appelle `hasNext()` avant `next()`."
---

## Définition

`next()` renvoie l'élément **suivant** du parcours et avance d'un cran. `hasNext()` dit s'il en reste. Ensemble, ce sont les deux méthodes de base de l'Itérateur Java.

## Analogie

Le distributeur de tickets : on tire le suivant tant qu'il en reste.

## En Java

```java
import java.util.Iterator;
import java.util.List;

class Suivant {
    static int somme(List<Integer> notes) {
        int total = 0;
        Iterator<Integer> it = notes.iterator();
        while (it.hasNext()) {
            total += it.next();   // renvoie l'élément suivant et avance
        }
        return total;
    }
}
```

## Pièges courants

- Appeler `next()` sans vérifier `hasNext()` : `NoSuchElementException` à la fin.
- Appeler `next()` deux fois dans le même tour de boucle : on saute un élément.

## À retenir

- On appelle `hasNext()` avant `next()`.
- `next()` renvoie l'élément suivant et avance.
