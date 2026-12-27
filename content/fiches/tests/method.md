---
mot: METHOD
titre: "Method"
niveau: 1
voir_aussi: [CLASS, ANNOTATION, TEST]
docs:
  - titre: "Java Tutorials – Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Un test devrait porter sur un seul comportement."
    reponse: vrai
    explication: "L'échec est alors facile à comprendre."
    phrase: "Un test, un comportement."
  - affirmation: "JUnit exécute comme test une méthode sans `@Test`."
    reponse: faux
    explication: "Sans annotation, elle est ignorée."
    phrase: "Oublier `@Test` : la méthode n'est jamais exécutée par JUnit."
---

## Définition

Une method, ou méthode, est **une fonction déclarée dans une classe**. En JUnit, une méthode annotée `@Test` est un test.

## Analogie

Une touche d'une machine à café : un nom, et une action précise quand on l'appelle.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.Test;

class TexteTest {
    @Test
    void metEnMajuscules() { // une méthode de test
        assertEquals("OK", "ok".toUpperCase());
    }
}
```

## Pièges courants

- Oublier `@Test` : la méthode n'est jamais exécutée par JUnit.
- Vérifier dix comportements dans la même méthode.

## À retenir

- Un test, un comportement.
- `@Test` la fait découvrir par JUnit.
