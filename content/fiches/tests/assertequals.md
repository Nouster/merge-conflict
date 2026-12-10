---
mot: ASSERTEQUALS
titre: assertEquals
niveau: 1
voir_aussi: [ASSERTION, ATTENDU, OBTENU, EGALITE]
docs:
  - titre: JUnit 5 – Assertions
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-assertions
defis:
  - affirmation: "Dans `assertEquals`, la valeur obtenue se met en premier."
    reponse: faux
    explication: "C'est la valeur attendue qui vient d'abord."
    phrase: "La valeur attendue vient en premier, l'obtenue en second."
  - affirmation: "`assertEquals` compare deux objets avec leur méthode `equals()`."
    reponse: vrai
    explication: "Pas avec `==`."
    phrase: "`assertEquals` compare avec `equals()`."
---

## Définition

`assertEquals(attendu, obtenu)` vérifie que deux valeurs sont **égales**. C'est l'assertion la plus utilisée de JUnit. Si elles diffèrent, le test échoue et affiche les deux valeurs.

## Analogie

Comparer le ticket de caisse avec le prix affiché en rayon.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class MotTest {
    @Test
    void enMajuscules() {
        assertEquals("BONJOUR", "bonjour".toUpperCase());   // attendu, puis obtenu
    }
}
```

## Pièges courants

- Inverser les deux arguments : le message d'échec annonce l'attendu à la place de l'obtenu.
- Comparer des nombres à virgule sans tolérance.

## À retenir

- La valeur attendue vient en premier, l'obtenue en second.
- `assertEquals` compare avec `equals()`.
