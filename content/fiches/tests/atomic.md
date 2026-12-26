---
mot: ATOMIC
titre: Opération atomique
niveau: 2
voir_aussi: [THREAD, SYNC, COUNTER]
docs:
  - titre: "Javadoc – java.util.concurrent.atomic"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/package-summary.html
defis:
  - affirmation: "`incrementAndGet()` est une opération atomique."
    reponse: vrai
    explication: "Aucune mise à jour n'est perdue."
    phrase: "`incrementAndGet()` l'est."
  - affirmation: "`i++` est sûr entre plusieurs threads."
    reponse: faux
    explication: "Il y a trois étapes."
    phrase: "`i++` n'est pas atomique."
---

## Définition

Une opération **atomique** est **indivisible** : les autres threads voient l'état d'avant ou d'après, jamais un entre-deux. Les classes comme `AtomicInteger` l'offrent sans verrou explicite.

## Analogie

Un virement : on ne doit jamais voir l'argent débité d'un côté et pas encore crédité.

## En Java

```java
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.IntStream;

class Compteur {
    static int compter() {
        AtomicInteger total = new AtomicInteger();
        IntStream.range(0, 1000).parallel()
                 .forEach(i -> total.incrementAndGet()); // indivisible
        return total.get(); // toujours 1000
    }
}
```

## Pièges courants

- Croire que `volatile` rend `i++` indivisible.
- Enchaîner `get()` puis `set()` : la paire n'est plus atomique.

## À retenir

- `i++` n'est pas atomique.
- `incrementAndGet()` l'est.
