---
mot: CSVSOURCE
titre: "@CsvSource"
niveau: 2
voir_aussi: [PARAMETRE, LIMITE, EQUIVALENCE]
docs:
  - titre: JUnit 5 – @CsvSource
    url: https://junit.org/junit5/docs/current/user-guide/#writing-tests-parameterized-tests-sources-CsvSource
defis:
  - affirmation: "Avec `@CsvSource`, il faut écrire une méthode de test par ligne de données."
    reponse: faux
    explication: "Une seule méthode, lancée une fois par ligne."
    phrase: "Une seule méthode, lancée une fois par ligne."
  - affirmation: "Chaque ligne de `@CsvSource` donne les arguments d'un essai."
    reponse: vrai
    explication: "Séparés par des virgules."
    phrase: "Chaque ligne donne les arguments d'un essai."
---

## Définition

`@CsvSource` fournit les données d'un **test paramétré** sous forme de **lignes** : chaque ligne, avec ses valeurs séparées par des virgules, devient les arguments d'un essai. Le même test tourne une fois par ligne.

## Analogie

Un tableau de conversion : une ligne par exemple, et on vérifie chaque ligne avec la même règle.

## En Java

```java
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import static org.junit.jupiter.api.Assertions.assertEquals;

class CarreTest {
    @ParameterizedTest
    @CsvSource({"1, 1", "2, 4", "-3, 9"})   // une ligne = un essai
    void carre(int x, int attendu) {
        assertEquals(attendu, x * x);
    }
}
```

## Pièges courants

- Copier-coller la même méthode de test pour chaque jeu de valeurs.
- Mettre des dizaines de lignes sans dire ce que chacune représente.

## À retenir

- Une seule méthode, lancée une fois par ligne.
- Chaque ligne donne les arguments d'un essai.
