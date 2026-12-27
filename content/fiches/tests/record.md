---
mot: RECORD
titre: "Record"
niveau: 3
voir_aussi: [CLASS, VALUE, ASSERT]
docs:
  - titre: "Java API – Record"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Record.html
defis:
  - affirmation: "Deux records aux mêmes composants sont égaux selon `equals`, sauf redéfinition."
    reponse: vrai
    explication: "Il est généré."
    phrase: "Égalité fondée sur les composants."
  - affirmation: "Une liste placée dans un record ne peut plus être modifiée."
    reponse: faux
    explication: "Seule la référence est figée."
    phrase: "Croire qu'un composant `List` devient non modifiable : seul le champ est final."
---

## Définition

Un `record` est **une classe compacte pour des données non modifiables par réaffectation**. `equals`, `hashCode` et `toString` sont générés, ce qui rend les assertions lisibles.

## Analogie

Une carte d'identité : des champs fixés à l'impression.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

record Point(int x, int y) {}

class PointTest {
    @Test
    void compareLesValeurs() {
        assertEquals(new Point(1, 2), new Point(1, 2)); // equals généré
    }
}
```

## Pièges courants

- Croire qu'un composant `List` devient non modifiable : seul le champ est final.
- Écrire `getX()` : l'accesseur s'appelle `x()`.

## À retenir

- Égalité fondée sur les composants.
- L'immuabilité est superficielle.
