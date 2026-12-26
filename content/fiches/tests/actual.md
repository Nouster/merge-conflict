---
mot: ACTUAL
titre: "Actual (valeur obtenue)"
niveau: 1
voir_aussi: [EXPECTED, RESULT, VALUE]
docs:
  - titre: "JUnit – User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Avec JUnit, la valeur attendue se place avant la valeur obtenue."
    reponse: vrai
    explication: "C'est l'ordre des paramètres d'`assertEquals`."
    phrase: "Avec JUnit : attendu d'abord, obtenu ensuite."
  - affirmation: "En anglais, « actual » veut dire « actuel »."
    reponse: faux
    explication: "C'est un faux ami : il veut dire « réel »."
    phrase: "Croire qu'« actual » veut dire « actuel » : il veut dire « réel »."
---

## Définition

La valeur **actual** est **ce que le code a réellement produit** pendant le test. On la compare à la valeur attendue : si elles diffèrent, le test échoue.

## Analogie

Le ticket de caisse réel, comparé au prix affiché en rayon.

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class SommeTest {
    @Test
    void additionne() {
        int actual = Integer.sum(2, 3); // valeur obtenue
        assertEquals(5, actual);
    }
}
```

## Pièges courants

- Inverser attendu et obtenu : le message d'échec dit alors le contraire.
- Croire qu'« actual » veut dire « actuel » : il veut dire « réel ».

## À retenir

- Actual = ce que le code a produit.
- Avec JUnit : attendu d'abord, obtenu ensuite.
