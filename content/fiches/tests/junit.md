---
mot: JUNIT
titre: JUnit
niveau: 1
voir_aussi: [ANNOTATION, ASSERTION, UNITAIRE, FAIL]
docs:
  - titre: JUnit 5 User Guide
    url: https://docs.junit.org/5.13.0/user-guide/
  - titre: Site officiel de JUnit
    url: https://junit.org/
defis:
  - affirmation: "JUnit ne garantit pas l'ordre d'exécution des tests."
    reponse: vrai
    explication: "Un test ne doit pas dépendre d'un autre."
    phrase: "Faire dépendre un test d'un autre : JUnit ne garantit pas l'ordre d'exécution."
  - affirmation: "En JUnit 5, les classes de test doivent être `public`."
    reponse: faux
    explication: "Elles n'en ont plus besoin."
    phrase: "Oublier que les classes de test n'ont plus besoin d'être `public` en JUnit 5."
---

## Définition

**JUnit** est le framework de tests de référence en Java. La version 5 (aussi appelée *Jupiter*) fournit les annotations (`@Test`, `@BeforeEach`…), les assertions et un moteur qui découvre et lance les tests. Maven, Gradle et les IDE savent l'exécuter directement.

## Analogie

Un banc d'essai en atelier : on y fixe une pièce, on lance une série de mesures automatiques, et un voyant passe au vert ou au rouge pour chaque mesure.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class Compteur {
    private int valeur;

    void incrementer() {
        valeur++;
    }

    int valeur() {
        return valeur;
    }
}

@DisplayName("Un compteur")
class CompteurTest {
    private Compteur compteur;

    @BeforeEach
    void creer() {
        compteur = new Compteur(); // un compteur neuf avant chaque test
    }

    @Test
    @DisplayName("commence à zéro")
    void commenceAZero() {
        assertEquals(0, compteur.valeur());
    }

    @Test
    @DisplayName("augmente de un")
    void augmente() {
        compteur.incrementer();
        assertEquals(1, compteur.valeur());
    }
}
```

## Pièges courants

- Mélanger JUnit 4 (`org.junit.Test`) et JUnit 5 (`org.junit.jupiter.api.Test`) : les tests ne sont pas tous lancés.
- Faire dépendre un test d'un autre : JUnit ne garantit pas l'ordre d'exécution.
- Oublier que les classes de test n'ont plus besoin d'être `public` en JUnit 5.

## À retenir

- JUnit 5 = `org.junit.jupiter.api`.
- Une méthode annotée `@Test` = un test, indépendant des autres.
- `@BeforeEach` prépare un état neuf avant chaque test.
