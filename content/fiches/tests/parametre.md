---
mot: PARAMETRE
titre: Test paramétré
niveau: 2
voir_aussi: [FIXTURE, COUVERTURE, REGRESSION]
docs:
  - titre: JUnit 5 User Guide – Parameterized Tests
    url: https://docs.junit.org/5.13.0/user-guide/#writing-tests-parameterized-tests
---

## Définition

Un **test paramétré** exécute la même méthode plusieurs fois avec des données différentes. En JUnit 5 : `@ParameterizedTest` et une source de données comme `@ValueSource`, `@CsvSource` ou `@MethodSource`. Chaque jeu de données apparaît comme un cas séparé dans le rapport.

## Analogie

Un moule à gâteaux avec plusieurs empreintes : une seule recette, et chaque empreinte donne un gâteau de taille différente.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

class Texte {
    static boolean palindrome(String s) {
        return new StringBuilder(s).reverse().toString().equals(s);
    }

    static String majuscules(String s) {
        return s.toUpperCase();
    }
}

class TexteTest {
    @ParameterizedTest
    @ValueSource(strings = {"kayak", "radar", "ici"})
    void reconnaitLesPalindromes(String mot) {
        assertTrue(Texte.palindrome(mot));
    }

    @ParameterizedTest(name = "{0} → {1}")
    @CsvSource({"java, JAVA", "junit, JUNIT", "été, ÉTÉ"})
    void metEnMajuscules(String entree, String attendu) {
        assertEquals(attendu, Texte.majuscules(entree));
    }
}
```

## Pièges courants

- Oublier la dépendance `junit-jupiter-params` : les annotations sont introuvables.
- Mettre `@Test` en plus de `@ParameterizedTest` : la méthode est lancée sans arguments et échoue.
- Regrouper des cas qui testent des règles différentes : un test paramétré = une seule règle.

## À retenir

- `@ParameterizedTest` + une source (`@ValueSource`, `@CsvSource`…).
- Une règle, plusieurs exemples.
- Le paramètre `name` rend le rapport lisible.
