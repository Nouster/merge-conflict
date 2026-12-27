---
mot: SOURCE
titre: Sources d'arguments des tests paramétrés
niveau: 3
voir_aussi: [CSVSOURCE, ARGUMENTS, PARAMETER, ANNOTATION]
docs:
  - titre: JUnit – User Guide
    url: https://docs.junit.org/current/user-guide/#writing-tests-parameterized-tests-sources
defis:
  - affirmation: "`@CsvSource` convient à un test qui reçoit plusieurs colonnes."
    reponse: vrai
    explication: "Chaque ligne CSV donne les arguments."
    phrase: "`@CsvSource` convient à plusieurs colonnes."
  - affirmation: "`@ValueSource` fournit plusieurs arguments par exécution."
    reponse: faux
    explication: "Il n'en donne qu'un."
    phrase: "Utiliser `@ValueSource` quand le test attend plusieurs arguments."
---

## Définition

Une source **fournit les arguments d'un test paramétré JUnit**. `@ValueSource`, `@CsvSource` ou `@MethodSource` déclarent d'où viennent les valeurs.

## Analogie

La réserve d'une imprimante : le modèle reste le même, les feuilles changent.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

class PariteTest {
    @ParameterizedTest
    @ValueSource(ints = {2, 4, 8}) // la source des arguments
    void estPair(int n) {
        assertTrue(n % 2 == 0);
    }
}
```

## Pièges courants

- Mettre `@Test` à la place de `@ParameterizedTest` avec une source.
- Utiliser `@ValueSource` quand le test attend plusieurs arguments.

## À retenir

- Une source alimente un `@ParameterizedTest`.
- `@CsvSource` convient à plusieurs colonnes.
