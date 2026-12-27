---
mot: ASSERTSAME
titre: assertSame
niveau: 2
voir_aussi: [ASSERT, SAME, ASSERTTRUE]
docs:
  - titre: "Javadoc – Assertions"
    url: https://docs.junit.org/current/api/org.junit.jupiter.api/org/junit/jupiter/api/Assertions.html
defis:
  - affirmation: "Pour comparer des valeurs, on préfère `assertEquals`."
    reponse: vrai
    explication: "Il s'appuie sur `equals`."
    phrase: "Pour comparer des valeurs, `assertEquals`."
  - affirmation: "`assertSame` compare les objets avec `equals`."
    reponse: faux
    explication: "Il utilise l'identité."
    phrase: "`assertSame` compare les références."
---

## Définition

`assertSame` vérifie que deux références désignent **le même objet** (`==`). `assertEquals` se contente de l'égalité selon `equals` : deux objets distincts peuvent la satisfaire.

## Analogie

Deux exemplaires d'un livre sont égaux, mais ce n'est pas le même livre.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertSame;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;
class ReferenceTest {
    @Test
    void compareLesReferences() {
        List<String> a = new ArrayList<>();
        assertSame(a, a);                       // même objet
        assertEquals(a, new ArrayList<>());     // égaux selon equals
        assertNotSame(a, new ArrayList<>());    // mais deux objets
    }
}
```

## Pièges courants

- L'utiliser pour comparer des valeurs : deux chaînes égales peuvent échouer.
- Croire que de petits `Integer` égaux et distincts se comportent comme les grands : le cache trompe.

## À retenir

- `assertSame` compare les références.
- Pour comparer des valeurs, `assertEquals`.
