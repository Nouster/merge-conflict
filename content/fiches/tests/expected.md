---
mot: EXPECTED
titre: "Valeur attendue"
niveau: 1
voir_aussi: [RESULT, ACTUAL, ASSERTION, EXPECT]
docs:
  - titre: "JUnit – Assertions"
    url: https://docs.junit.org/5.13.0/user-guide/#writing-tests-assertions
defis:
  - affirmation: "En JUnit, `assertEquals` reçoit la valeur attendue en premier."
    reponse: vrai
    explication: "L'ordre est attendu puis obtenu."
    phrase: "Attendu d'abord, obtenu ensuite en JUnit."
  - affirmation: "La valeur attendue gagne à être recalculée avec la formule du code testé."
    reponse: faux
    explication: "Le test répéterait alors le même bug."
    phrase: "Recalculer la valeur attendue avec la même formule que le code."
---

## Définition

La valeur attendue (expected) est **la réponse que le test connaît à l'avance**. Elle vient de la règle métier, pas du code qu'on teste.

## Analogie

Le corrigé d'un exercice : on le prépare avant de regarder la copie.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class DoubleTest {
    @Test
    void doubleLeNombre() {
        assertEquals(8, 4 * 2); // 8 : attendu, puis le résultat obtenu
    }
}
```

## Pièges courants

- Recalculer la valeur attendue avec la même formule que le code.
- Passer le résultat obtenu en premier dans `assertEquals`.

## À retenir

- Attendu d'abord, obtenu ensuite en JUnit.
- La valeur vient de la règle, pas du code.
