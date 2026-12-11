---
mot: GRAINE
titre: Graine (seed)
niveau: 2
voir_aussi: [ALEATOIRE, REPRODUCTIBLE, FLAKY]
docs:
  - titre: Documentation Java – Random(long seed)
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Random.html#%3Cinit%3E(long)
defis:
  - affirmation: "Deux `new Random(42)` donnent des suites différentes."
    reponse: faux
    explication: "Même graine, même suite de nombres."
    phrase: "Même graine, même suite de nombres."
  - affirmation: "Afficher la graine d'un test aléatoire qui échoue permet de le rejouer."
    reponse: vrai
    explication: "On relance avec la même graine."
    phrase: "Afficher la graine permet de rejouer un échec."
---

## Définition

La **graine** (*seed*) est le **nombre de départ** d'un générateur pseudo-aléatoire. Avec la **même graine**, il produit **la même suite** de nombres : un test aléatoire devient rejouable.

## Analogie

La graine d'une plante : la même graine donne toujours la même variété.

## En Java

```java
import java.util.Random;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class GraineTest {
    @Test
    void memeGraineMemeSuite() {
        Random a = new Random(42);
        Random b = new Random(42);
        assertEquals(a.nextInt(), b.nextInt());   // même graine → même nombre
    }
}
```

## Pièges courants

- Lancer un test aléatoire sans noter la graine : l'échec ne se rejoue pas.
- Fixer une graine pour toujours : on perd l'intérêt du hasard.

## À retenir

- Même graine, même suite de nombres.
- Afficher la graine permet de rejouer un échec.
