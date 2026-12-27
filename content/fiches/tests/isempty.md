---
mot: ISEMPTY
titre: "isEmpty()"
niveau: 3
voir_aussi: [EMPTY, SIZE, ASSERTTRUE]
docs:
  - titre: "Java API – String"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html
defis:
  - affirmation: "Appelée sur une référence `null`, `isEmpty()` lève une `NullPointerException`."
    reponse: vrai
    explication: "Il n'y a pas d'objet à interroger."
    phrase: "Appeler `isEmpty()` sur `null` : `NullPointerException`."
  - affirmation: "Une chaîne faite d'espaces est considérée vide par `isEmpty()`."
    reponse: faux
    explication: "Les espaces sont des caractères."
    phrase: "`isEmpty()` compte aussi les espaces."
---

## Définition

`isEmpty()` répond **vrai quand il n'y a aucun élément ou caractère**. Elle existe sur les collections, les `String` et `Optional`.

## Analogie

Ouvrir la boîte aux lettres : y a-t-il quelque chose, oui ou non ?

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import org.junit.jupiter.api.Test;

class VideTest {
    @Test
    void videOuNon() {
        assertTrue(List.of().isEmpty());
        assertFalse("  ".isEmpty());   // deux espaces sont des caractères
        assertTrue("  ".isBlank());
    }
}
```

## Pièges courants

- Croire qu'une chaîne d'espaces est vide : c'est `isBlank()` qu'il faut.
- Appeler `isEmpty()` sur `null` : `NullPointerException`.

## À retenir

- Vide n'est pas `null`.
- `isEmpty()` compte aussi les espaces.
