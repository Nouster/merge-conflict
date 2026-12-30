---
mot: DEQUE
titre: Deque
niveau: 3
voir_aussi: []
docs:
- titre: Documentation Deque
  url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Deque.html
defis:
- affirmation: Une Deque peut servir de pile comme de file.
  reponse: vrai
  explication: push et pop agissent en tête.
  phrase: push et pop agissent en tête.
- affirmation: Stack reste la classe recommandée par Java pour toute nouvelle pile.
  reponse: faux
  explication: ArrayDeque est recommandé.
  phrase: 'Utiliser Stack pour une pile : ArrayDeque est recommandé.'
---

## Définition

File à double extrémité : **on ajoute et retire au début comme à la fin**. Elle sert aussi bien de pile que de file.

## Analogie

Un tube de balles ouvert aux deux bouts.

## En Java

```java
import java.util.*;
class Demo {
    void tester() {
        Deque<Integer> d = new ArrayDeque<>();
        d.addFirst(1); // côté tête
        d.addLast(2);  // côté queue
    }
}
```

## Pièges courants

- Utiliser Stack pour une pile : ArrayDeque est recommandé.
- Ajouter null dans un ArrayDeque : représenter l'absence autrement.

## À retenir

- push et pop agissent en tête.
- Une même structure sert de pile ou de file.
