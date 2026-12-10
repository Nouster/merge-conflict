---
mot: WILDCARD
titre: Joker
niveau: 3
voir_aussi: [BORNE, COVARIANCE, ERASURE, GENERIQUE]
docs:
  - titre: The Java Tutorials – Jokers (wildcards)
    url: https://docs.oracle.com/javase/tutorial/java/generics/wildcards.html
defis:
  - affirmation: "On peut ajouter un `Integer` à une `List<? extends Number>`."
    reponse: faux
    explication: "Le type exact est inconnu : l'ajout est refusé, seule la lecture est permise."
    phrase: "Chercher à écrire dans un `? extends` : le compilateur refuse."
  - affirmation: "`List<?>` accepte n'importe quelle liste en lecture."
    reponse: vrai
    explication: "On lit des `Object`, sans connaître le type exact."
    phrase: "`extends` pour lire, `super` pour écrire."
---

## Définition

Le **joker** (`?`) représente un **type inconnu** dans un générique. `? extends T` accepte `T` et ses sous-types (lecture) ; `? super T` accepte `T` et ses parents (écriture).

## Analogie

Une étiquette « contenu mystère » : on peut la lire, mais pas y glisser n'importe quoi.

## En Java

```java
import java.util.ArrayList;
import java.util.List;

class Demo {
    double somme(List<? extends Number> l) {   // lecture seule
        double s = 0;
        for (Number n : l) s += n.doubleValue();
        return s;
    }

    void remplir(List<? super Integer> l) {    // écriture d'entiers
        l.add(42);
    }
}
```

## Pièges courants

- Chercher à écrire dans un `? extends` : le compilateur refuse.
- Oublier la règle PECS : le producteur utilise `extends`, le consommateur `super`.

## À retenir

- `extends` pour lire, `super` pour écrire.
- `?` seul : n'importe quel type, sans écriture.
