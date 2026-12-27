---
mot: NEXT
titre: "next() : avancer d'un élément"
niveau: 3
voir_aussi: [STEPOVER, STUBBING, DEBUG, RESULT]
docs:
  - titre: "Python – pdb"
    url: https://docs.python.org/3/library/pdb.html
defis:
  - affirmation: "Un stub répète sa dernière valeur aux appels suivants."
    reponse: vrai
    explication: "D'où le `false` final."
    phrase: "La dernière valeur d'un stub se répète."
  - affirmation: "Stubber `next()` avec `true` seul termine bien la boucle."
    reponse: faux
    explication: "La valeur se répète sans fin."
    phrase: "Stubber `next()` avec `true` seul et créer une boucle infinie."
---

## Définition

`next` signifie **passer à l'élément ou à la ligne suivante**. En test, on en prépare les retours d'un itérateur ; dans `pdb`, il avance sans entrer dans les fonctions.

## Analogie

Tourner une page : on avance d'un cran, sans lire les notes en bas.

## En Java

```java
import static org.mockito.Mockito.*;

import java.sql.ResultSet;
import java.sql.SQLException;
import org.junit.jupiter.api.Test;

class LectureTest {
    @Test
    void uneSeuleLigne() throws SQLException {
        ResultSet rs = mock(ResultSet.class);
        // une ligne, puis la fin
        when(rs.next()).thenReturn(true, false);
    }
}
```

## Pièges courants

- Stubber `next()` avec `true` seul et créer une boucle infinie.
- Confondre `next` et `step` dans un débogueur.

## À retenir

- La dernière valeur d'un stub se répète.
- `next` franchit un appel, `step` y entre.
