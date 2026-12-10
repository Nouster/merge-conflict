---
mot: DELTA
titre: Tolérance (delta)
niveau: 1
voir_aussi: [ASSERTEQUALS, EGALITE]
docs:
  - titre: JUnit 5 – Assertions
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-assertions
defis:
  - affirmation: "`assertEquals(0.3, 0.1 + 0.2)` passe en Java."
    reponse: faux
    explication: "`0.1 + 0.2` vaut 0.30000000000000004."
    phrase: "Les `double` se comparent avec une tolérance."
  - affirmation: "Pour l'argent, on évite `double` et on préfère `BigDecimal` ou les centimes en `long`."
    reponse: vrai
    explication: "Les arrondis s'accumulent sinon."
    phrase: "Utiliser `double` pour des montants d'argent : préférer `BigDecimal` ou des centimes en `long`."
---

## Définition

Les nombres à virgule (`double`) ne sont pas exacts en machine. Pour les comparer, on donne à `assertEquals` une **tolérance** en troisième argument : l'écart accepté, appelé **delta**.

## Analogie

Une balance de cuisine : 499 g ou 501 g, on accepte que ce soit « 500 g ».

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class CalculTest {
    @Test
    void sommeDeDecimaux() {
        assertEquals(0.3, 0.1 + 0.2, 0.0001);   // delta : écart toléré
    }
}
```

## Pièges courants

- Comparer des `double` sans tolérance : le test échoue pour un arrondi invisible.
- Utiliser `double` pour des montants d'argent : préférer `BigDecimal` ou des centimes en `long`.

## À retenir

- Les `double` se comparent avec une tolérance.
- La tolérance est le troisième argument d'`assertEquals`.
