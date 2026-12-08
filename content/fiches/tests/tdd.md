---
mot: TDD
titre: TDD (développement piloté par les tests)
niveau: 2
voir_aussi: [COUVERTURE, REGRESSION, REFACTORING]
docs:
  - titre: Martin Fowler – Test Driven Development
    url: https://martinfowler.com/bliki/TestDrivenDevelopment.html
defis:
  - affirmation: "En TDD, on peut sauter l'étape rouge si le test est simple."
    reponse: faux
    explication: "On ne saurait pas si le test peut échouer."
    phrase: "Sauter l'étape rouge : on ne sait pas si le test peut échouer."
  - affirmation: "En TDD, le test décrit le comportement avant le code."
    reponse: vrai
    explication: "Rouge, vert, refactor."
    phrase: "Le test décrit le comportement avant le code."
---

## Définition

Le **TDD** (*Test-Driven Development*) consiste à écrire **le test avant le code**, en cycles très courts : **rouge** (un test qui échoue), **vert** (le code le plus simple qui le fait passer), **refactor** (améliorer le code, tests au vert). Le code produit est testable par construction, et chaque comportement a son test.

## Analogie

Dessiner la cible avant de tirer : on sait exactement ce qu'on vise, et on voit tout de suite si on l'a touchée.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

// Cycle 1 — rouge : fizzBuzz(3) doit valoir "Fizz" ; vert : un if suffit.
// Cycle 2 — rouge : fizzBuzz(5) doit valoir "Buzz" ; vert : un deuxième if.
// Cycle 3 — rouge : fizzBuzz(15) ; vert ; refactor : on garde la version la plus lisible.
class FizzBuzz {
    static String de(int n) {
        if (n % 15 == 0) return "FizzBuzz";
        if (n % 3 == 0) return "Fizz";
        if (n % 5 == 0) return "Buzz";
        return String.valueOf(n);
    }
}

class FizzBuzzTest {
    @Test void multipleDe3() { assertEquals("Fizz", FizzBuzz.de(3)); }
    @Test void multipleDe5() { assertEquals("Buzz", FizzBuzz.de(5)); }
    @Test void multipleDe15() { assertEquals("FizzBuzz", FizzBuzz.de(15)); }
    @Test void autreNombre() { assertEquals("7", FizzBuzz.de(7)); }
}
```

## Pièges courants

- Sauter l'étape rouge : on ne sait pas si le test peut échouer.
- Faire de grands pas (dix tests d'un coup) : on perd le bénéfice du cycle court.
- Oublier le refactoring : le code passe les tests mais se dégrade.

## À retenir

- Rouge, vert, refactor.
- Des pas petits et fréquents.
- Le test décrit le comportement avant le code.
