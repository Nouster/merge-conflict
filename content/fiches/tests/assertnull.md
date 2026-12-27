---
mot: ASSERTNULL
titre: "assertNull"
niveau: 1
voir_aussi: [ASSERT, "NULL", ASSERTION, ASSERTTRUE]
docs:
  - titre: "JUnit 5 – User Guide"
    url: https://docs.junit.org/current/user-guide/
defis:
  - affirmation: "Le contraire de `assertNull` est `assertNotNull`."
    reponse: vrai
    explication: "Il exige une valeur."
    phrase: "Son contraire est `assertNotNull`."
  - affirmation: "Une chaîne vide fait réussir `assertNull`."
    reponse: faux
    explication: "Une chaîne vide est un objet."
    phrase: "Croire qu'une chaîne vide ou une liste vide passe `assertNull`."
---

## Définition

`assertNull` est une assertion JUnit qui **réussit seulement si la valeur est `null`**. On s'en sert quand l'absence de résultat est le comportement attendu.

## Analogie

Ouvrir la boîte aux lettres en s'attendant à la trouver vide.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertNull;

import java.util.Map;
import org.junit.jupiter.api.Test;
class CacheTest {
    @Test
    void cleInconnue() {
        assertNull(Map.of("a", 1).get("z")); // rien n'est trouvé
    }
}
```

## Pièges courants

- Croire qu'une chaîne vide ou une liste vide passe `assertNull`.
- Écrire `assertEquals(null, x)` au lieu de l'assertion prévue.

## À retenir

- `assertNull` attend exactement `null`.
- Son contraire est `assertNotNull`.
