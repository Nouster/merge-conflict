---
mot: EVIDENTE
titre: Implémentation évidente
niveau: 2
voir_aussi: [TDD, TRIANGULER, PETITSPAS]
docs:
  - titre: Kent Beck – Test-Driven Development by Example
    url: https://www.oreilly.com/library/view/test-driven-development/0321146530/
defis:
  - affirmation: "En TDD, on doit toujours avancer par tout petits pas, même pour un code trivial."
    reponse: faux
    explication: "Si la solution est évidente, on l'écrit directement."
    phrase: "Si la solution est évidente, on l'écrit directement."
  - affirmation: "Si l'implémentation évidente fait échouer le test, on revient à des pas plus petits."
    reponse: vrai
    explication: "On réduit la marche."
    phrase: "Si le test échoue, on revient à des pas plus petits."
---

## Définition

L'**implémentation évidente** est une des stratégies du TDD selon Kent Beck : quand on **sait** écrire le code, on l'écrit **directement**. Si le test échoue quand même, on redescend à des pas plus petits.

## Analogie

Monter un escalier : quatre à quatre si on est sûr de soi, marche par marche si on trébuche.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class CarreTest {
    static int carre(int x) { return x * x; }   // évident : écrit d'un coup

    @Test void carreDeTrois() { assertEquals(9, carre(3)); }
}
```

## Pièges courants

- Avancer par tout petits pas pour un code trivial : on perd du temps.
- Écrire d'un coup un code compliqué et s'entêter quand le test échoue.

## À retenir

- Si la solution est évidente, on l'écrit directement.
- Si le test échoue, on revient à des pas plus petits.
