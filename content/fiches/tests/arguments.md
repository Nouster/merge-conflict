---
mot: ARGUMENTS
titre: "Arguments (tests paramétrés)"
niveau: 3
voir_aussi: [ARRAY, STREAM, CSVSOURCE]
docs:
  - titre: "JUnit 5 User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Un `Arguments` fourni par la méthode source donne une exécution du test."
    reponse: vrai
    explication: "Un cas, une exécution."
    phrase: "Un `Arguments` correspond à une exécution du test."
  - affirmation: "L'ordre des valeurs dans `Arguments.of` est sans importance."
    reponse: faux
    explication: "Elles suivent l'ordre des paramètres."
    phrase: "Changer l'ordre des valeurs sans changer celui des paramètres de la méthode de test."
---

## Définition

Dans JUnit 5, `Arguments` regroupe **les valeurs d'un cas de test paramétré**. Une méthode fournisseuse en renvoie plusieurs, et le même test s'exécute une fois par cas.

## Analogie

Des fiches de commande pour une même recette : à chaque fiche, d'autres quantités.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.stream.Stream;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;

class CarreTest {
    static Stream<Arguments> cas() {
        return Stream.of(Arguments.of(2, 4), Arguments.of(3, 9));
    }
    @ParameterizedTest @MethodSource("cas")
    void eleveAuCarre(int n, int attendu) { assertEquals(attendu, n * n); }
}
```

## Pièges courants

- Changer l'ordre des valeurs sans changer celui des paramètres de la méthode de test.
- Recopier le test pour chaque valeur au lieu de le paramétrer.

## À retenir

- Un `Arguments` correspond à une exécution du test.
- `Arguments.of` regroupe les valeurs d'un cas.
