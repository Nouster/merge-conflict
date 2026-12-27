---
mot: COUNTER
titre: "Compteur"
niveau: 2
voir_aussi: [ATOMIC, THREAD, TIMES, LATCH]
docs:
  - titre: "Javadoc – AtomicInteger"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html
defis:
  - affirmation: "`volatile` ne suffit pas à rendre une incrémentation atomique."
    reponse: vrai
    explication: "Il garantit la visibilité, pas l'atomicité."
    phrase: "Croire que `volatile` rend l'incrémentation atomique."
  - affirmation: "Un test de concurrence réussi une fois prouve l'absence de bug."
    reponse: faux
    explication: "L'entrelacement change d'une exécution à l'autre."
    phrase: "Un test de concurrence qui passe une fois ne prouve rien."
---

## Définition

Un compteur est **une valeur qu'on augmente à chaque événement**, par exemple à chaque appel. Partagé entre threads, il doit être mis à jour de façon atomique.

## Analogie

Le clicker d'un agent à l'entrée d'une salle : une pression par personne.

## En Java

```java
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.IntStream;

class Demo {
    int compter() {
        AtomicInteger counter = new AtomicInteger();
        IntStream.range(0, 1000)
            .parallel()
            .forEach(i -> counter.incrementAndGet()); // aucune perte
        return counter.get();
    }
}
```

## Pièges courants

- Utiliser `count++` sur un champ partagé entre threads.
- Croire que `volatile` rend l'incrémentation atomique.

## À retenir

- `AtomicInteger` pour compter entre threads.
- Un test de concurrence qui passe une fois ne prouve rien.
