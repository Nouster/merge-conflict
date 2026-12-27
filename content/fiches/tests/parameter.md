---
mot: PARAMETER
titre: Paramètre
niveau: 2
voir_aussi: [ARGUMENT, METHOD, ANNOTATION]
docs:
  - titre: Guide JUnit
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Un test paramétré rejoue la même logique avec plusieurs jeux de données."
    reponse: vrai
    explication: "Seules les valeurs changent."
    phrase: "Une logique, plusieurs jeux de données."
  - affirmation: "Le paramètre est la valeur transmise à l'appel."
    reponse: faux
    explication: "C'est l'argument qui est transmis."
    phrase: "Paramètre : déclaré ; argument : transmis."
---

## Définition

Un paramètre est **la variable déclarée dans la signature** d'une méthode ; l'argument est la valeur reçue. Un test paramétré rejoue la même logique avec plusieurs jeux de valeurs.

## Analogie

Les cases vides d'un formulaire, que chaque personne remplit à sa façon.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class DoubleTest {
    @ParameterizedTest
    @CsvSource({"1,2", "5,10"})
    void double_(int entree, int attendu) { // deux paramètres
        assertEquals(attendu, entree * 2);
    }
}
```

## Pièges courants

- Mettre des branches `if` dans le test pour gérer chaque ligne.
- Oublier `@ParameterizedTest` et garder `@Test`.

## À retenir

- Une logique, plusieurs jeux de données.
- Paramètre : déclaré ; argument : transmis.
