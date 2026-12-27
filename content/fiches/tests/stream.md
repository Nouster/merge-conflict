---
mot: STREAM
titre: "Stream"
niveau: 3
voir_aussi: [ARGUMENTS, ARRAY, LOOP]
docs:
  - titre: "Java API – Stream"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html
defis:
  - affirmation: "Sans opération terminale, un `map` sur un flux n'est pas exécuté."
    reponse: vrai
    explication: "Les flux sont paresseux."
    phrase: "Oublier l'opération terminale : les `map` et `filter` ne sont jamais exécutés."
  - affirmation: "On peut appeler deux opérations terminales sur le même flux."
    reponse: faux
    explication: "La seconde lève une exception."
    phrase: "À usage unique."
---

## Définition

Un `Stream` est **une suite d'éléments traitée à la demande**, par des opérations enchaînées. Rien ne s'exécute avant l'opération terminale, et un flux ne sert qu'une fois.

## Analogie

Un tapis roulant d'usine : il ne démarre que quand quelqu'un attend au bout.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.stream.Stream;
import org.junit.jupiter.api.Test;

class FluxTest {
    @Test
    void neSeLitQuUneFois() {
        Stream<Integer> flux = Stream.of(1, 2, 3);
        assertEquals(3, flux.count());                       // opération terminale
        assertThrows(IllegalStateException.class, flux::count);
    }
}
```

## Pièges courants

- Réutiliser un flux déjà consommé.
- Oublier l'opération terminale : les `map` et `filter` ne sont jamais exécutés.

## À retenir

- Paresseux jusqu'à l'opération terminale.
- À usage unique.
