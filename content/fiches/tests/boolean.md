---
mot: BOOLEAN
titre: "Booléen"
niveau: 1
voir_aussi: ["TRUE", ASSERTTRUE, VALUE]
docs:
  - titre: "Java – Types primitifs"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "`Boolean`, avec une majuscule, peut valoir `null`."
    reponse: vrai
    explication: "C'est un objet, contrairement au type primitif."
    phrase: "Confondre `boolean` et `Boolean`, qui peut valoir `null`."
  - affirmation: "`assertTrue(a == b)` affiche les deux valeurs en cas d'échec."
    reponse: faux
    explication: "Le message dit seulement qu'on attendait vrai."
    phrase: "Écrire `assertTrue(a == b)` : le message n'affiche pas les deux valeurs."
---

## Définition

Un booléen est **un type qui n'a que deux valeurs : vrai ou faux**. Les conditions et beaucoup d'assertions reposent sur lui.

## Analogie

Un interrupteur : allumé ou éteint, rien entre les deux.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
class AgeTest {
    @Test
    void adulte() {
        boolean majeur = 20 >= 18; // vrai ou faux
        assertTrue(majeur);
    }
}
```

## Pièges courants

- Écrire `assertTrue(a == b)` : le message n'affiche pas les deux valeurs.
- Confondre `boolean` et `Boolean`, qui peut valoir `null`.

## À retenir

- Deux valeurs : `true` et `false`.
- Comparer avec `assertEquals`.
