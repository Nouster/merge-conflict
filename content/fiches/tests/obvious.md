---
mot: OBVIOUS
titre: "Obvious Implementation"
niveau: 3
voir_aussi: [TDD, RED, GREEN, REFACTOR]
docs:
  - titre: "Martin Fowler – Test Driven Development"
    url: https://martinfowler.com/bliki/TestDrivenDevelopment.html
defis:
  - affirmation: "En TDD, un échec inattendu invite à réduire la taille des pas."
    reponse: vrai
    explication: "La solution n'était pas si évidente."
    phrase: "Un échec inattendu invite à revenir à de petits pas."
  - affirmation: "Obvious Implementation permet d'écrire un gros bloc sans le tester."
    reponse: faux
    explication: "Le test reste le filet."
    phrase: "Juger tout évident et écrire un gros bloc sans test intermédiaire."
---

## Définition

Obvious Implementation consiste à **écrire directement le vrai code quand la solution est évidente**. C'est l'une des façons de passer au vert en TDD, avec Fake It et Triangulate.

## Analogie

Sur un trajet connu, on ne consulte pas la carte à chaque carrefour.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class AdditionTest {
    static int plus(int a, int b) {
        return a + b; // évident : pas besoin de faux résultat d'abord
    }

    @Test
    void additionne() {
        assertEquals(5, plus(2, 3));
    }
}
```

## Pièges courants

- Juger tout évident et écrire un gros bloc sans test intermédiaire.
- S'obstiner quand le test reste rouge au lieu de réduire le pas.

## À retenir

- À utiliser quand on sait vraiment quoi écrire.
- Un échec inattendu invite à revenir à de petits pas.
