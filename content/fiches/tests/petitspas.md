---
mot: PETITSPAS
titre: Petits pas
niveau: 2
voir_aussi: [TDD, TRIANGULER, EVIDENTE]
docs:
  - titre: Kent Beck – Test-Driven Development by Example
    url: https://www.oreilly.com/library/view/test-driven-development/0321146530/
defis:
  - affirmation: "Les petits pas ralentissent toujours le développement."
    reponse: faux
    explication: "Ils évitent de longues séances de débogage."
    phrase: "Les petits pas évitent de longues séances de débogage."
  - affirmation: "Quand on est perdu, on annule le dernier changement et on refait un pas plus petit."
    reponse: vrai
    explication: "On revient au dernier vert."
    phrase: "Quand on est perdu, on revient au dernier vert et on fait un pas plus petit."
---

## Définition

Avancer à **petits pas**, c'est faire des changements **minuscules** et relancer les tests après chacun : un test, quelques lignes, vert, on recommence. Une erreur se trouve alors toujours dans les dernières lignes écrites.

## Analogie

Traverser une rivière de pierre en pierre : à chaque pierre, on vérifie qu'on tient debout.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class RomainTest {
    // Pas 1 : un test pour 1, puis le code. Pas 2 : un test pour 2. Pas 3 : pour 4…
    static String romain(int n) { return n == 4 ? "IV" : "I".repeat(n); }

    @Test void un() { assertEquals("I", romain(1)); }
    @Test void deux() { assertEquals("II", romain(2)); }
    @Test void quatre() { assertEquals("IV", romain(4)); }
}
```

## Pièges courants

- Écrire beaucoup de code avant de relancer les tests.
- S'acharner quand un pas échoue au lieu de revenir au dernier vert.

## À retenir

- Les petits pas évitent de longues séances de débogage.
- Quand on est perdu, on revient au dernier vert et on fait un pas plus petit.
