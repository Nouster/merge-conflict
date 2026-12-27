---
mot: DYNAMIC
titre: Test dynamique
niveau: 2
voir_aussi: [PARAMETER, ANNOTATION, LIFECYCLE, METHOD]
docs:
  - titre: Guide JUnit
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "La liste des cas peut venir d'un calcul fait à l'exécution."
    reponse: vrai
    explication: "La fabrique les construit au lancement."
    phrase: "La liste des cas peut venir d'un calcul fait à l'exécution."
  - affirmation: "Un `@BeforeEach` s'exécute avant chaque cas généré."
    reponse: faux
    explication: "Il entoure la méthode fabrique seulement."
    phrase: "Le cycle de vie entoure la fabrique seulement."
---

## Définition

Un test dynamique est **créé pendant l'exécution** par une méthode `@TestFactory`. Utile quand la liste des cas vient d'un fichier ou d'un calcul.

## Analogie

Un menu composé le jour même selon le marché, plutôt qu'imprimé à l'avance.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.DynamicTest.dynamicTest;

import java.util.stream.Stream;
import org.junit.jupiter.api.DynamicTest;
import org.junit.jupiter.api.TestFactory;

class PairTest {
    @TestFactory
    Stream<DynamicTest> nombresPairs() {
        return Stream.of(2, 4).map(n ->
            dynamicTest("pair " + n, () -> assertTrue(n % 2 == 0))); // créé à la volée
    }
}
```

## Pièges courants

- Attendre un `@BeforeEach` avant chacun des cas générés.
- Les préférer à un test paramétré quand la liste est simple et fixe.

## À retenir

- La liste des cas peut venir d'un calcul fait à l'exécution.
- Le cycle de vie entoure la fabrique seulement.
