---
mot: SAME
titre: "assertSame"
niveau: 2
voir_aussi: [ASSERT, EXPECTED, ACTUAL, ASSERTSAME]
docs:
  - titre: "Javadoc – Assertions"
    url: https://docs.junit.org/current/api/org.junit.jupiter.api/org/junit/jupiter/api/Assertions.html
defis:
  - affirmation: "`assertSame` contrôle l'identité des objets."
    reponse: vrai
    explication: "Il compare les références."
    phrase: "`assertSame` : identité."
  - affirmation: "`assertSame` convient pour comparer le contenu de deux chaînes."
    reponse: faux
    explication: "Il faut `assertEquals`."
    phrase: "Utiliser `assertSame` pour comparer deux chaînes par leur contenu."
---

## Définition

`assertSame` vérifie que **deux références désignent le même objet**, comme `==`. `assertEquals`, lui, compare selon `equals`.

## Analogie

Deux exemplaires d'un même livre sont égaux ; seul le vôtre, avec vos notes, est le même.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;

import org.junit.jupiter.api.Test;

class IdentiteTest {
    @Test
    void egalesMaisDistinctes() {
        String a = new String("x");
        String b = new String("x");
        assertEquals(a, b);  // même contenu
        assertNotSame(a, b); // deux objets
    }
}
```

## Pièges courants

- Utiliser `assertSame` pour comparer deux chaînes par leur contenu.
- Se fier au cache des `Integer`, limité par défaut aux petites valeurs.

## À retenir

- `assertSame` : identité.
- `assertEquals` : égalité.
