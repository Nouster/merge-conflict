---
mot: CORRECTIF
titre: Correctif
niveau: 1
voir_aussi: [BUG, CAUSE, REGRESSION]
docs:
  - titre: Martin Fowler – Self Testing Code
    url: https://martinfowler.com/bliki/SelfTestingCode.html
defis:
  - affirmation: "Un correctif n'a pas besoin de test : le bug est réglé."
    reponse: faux
    explication: "Sans test, il peut revenir sans qu'on le voie."
    phrase: "Un correctif se livre avec le test qui reproduisait le bug."
  - affirmation: "On écrit d'abord un test qui échoue à cause du bug, puis le correctif."
    reponse: vrai
    explication: "Le test passe au vert quand c'est réglé."
    phrase: "On écrit d'abord le test qui échoue, puis le correctif."
---

## Définition

Un **correctif** est la modification qui **répare** un bug. On le livre avec un **test** qui reproduisait le bug : il prouve que c'est réglé et empêche le bug de **revenir**.

## Analogie

Réparer un pneu et le regonfler pour vérifier qu'il tient la pression.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class MoyenneTest {
    @Test
    void moyenneNonEntiere() {   // test écrit d'abord : il échouait avant le correctif
        assertEquals(12.5, Moyenne.de(new int[] {12, 13}), 0.001);
    }
}
class Moyenne {
    static double de(int[] n) { double s = 0; for (int x : n) s += x; return s / n.length; }   // correctif
}
```

## Pièges courants

- Livrer un correctif sans test : le bug reviendra peut-être.
- Corriger le symptôme plutôt que la cause.

## À retenir

- Un correctif se livre avec le test qui reproduisait le bug.
- On écrit d'abord le test qui échoue, puis le correctif.
