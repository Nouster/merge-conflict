---
mot: KATA
titre: Kata de code
niveau: 2
voir_aussi: [TDD, PETITSPAS, TRIANGULER]
docs:
  - titre: Coding Dojo – Katas
    url: https://codingdojo.org/kata/
defis:
  - affirmation: "Un kata se fait une seule fois, comme un exercice d'examen."
    reponse: faux
    explication: "On le refait souvent, pour s'entraîner."
    phrase: "Un kata se refait souvent, pour s'entraîner."
  - affirmation: "FizzBuzz est un kata classique pour pratiquer le TDD."
    reponse: vrai
    explication: "Court, connu, plein de petits pas."
    phrase: "FizzBuzz est un kata classique pour pratiquer le TDD."
---

## Définition

Un **kata** est un **petit exercice** de code qu'on **refait souvent** pour s'entraîner, comme les mouvements d'un art martial. Il sert à pratiquer le TDD, les petits pas et le nettoyage du code.

## Analogie

Faire ses gammes au piano : le même morceau, pour gagner en aisance.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class FizzBuzzTest {   // kata FizzBuzz : un test à la fois
    static String fizzBuzz(int n) {
        if (n % 15 == 0) return "FizzBuzz";
        if (n % 3 == 0) return "Fizz";
        if (n % 5 == 0) return "Buzz";
        return String.valueOf(n);
    }
    @Test void trois() { assertEquals("Fizz", fizzBuzz(3)); }
    @Test void quinze() { assertEquals("FizzBuzz", fizzBuzz(15)); }
}
```

## Pièges courants

- Le faire une fois et passer à autre chose : l'intérêt est de le refaire.
- Viser la solution finale d'un coup au lieu de pratiquer les petits pas.

## À retenir

- Un kata se refait souvent, pour s'entraîner.
- FizzBuzz est un kata classique pour pratiquer le TDD.
