---
mot: EGALITE
titre: Égalité d'objets
niveau: 1
voir_aussi: [ASSERTEQUALS, DELTA]
docs:
  - titre: Documentation Java – Object.equals
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals(java.lang.Object)
defis:
  - affirmation: "`assertEquals` compare deux objets avec `==`."
    reponse: faux
    explication: "Il appelle `equals()`."
    phrase: "`assertEquals` compare avec `equals()`."
  - affirmation: "Un `record` Java fournit `equals()` tout seul."
    reponse: vrai
    explication: "Deux records aux mêmes champs sont égaux."
    phrase: "Un `record` fournit `equals()` tout seul."
---

## Définition

`assertEquals` vérifie l'**égalité** avec la méthode `equals()`. Une classe qui ne la redéfinit pas compare les **adresses** en mémoire : deux objets identiques en apparence restent différents.

## Analogie

Deux billets de 10 € : différents billets, même valeur. `equals()` dit « même valeur ».

## En Java

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class PointTest {
    record Point(int x, int y) {}   // un record fournit equals()

    @Test
    void deuxPointsEgaux() {
        assertEquals(new Point(1, 2), new Point(1, 2));
    }
}
```

## Pièges courants

- Oublier de redéfinir `equals()` dans une classe : le test échoue sur deux objets « pareils ».
- Redéfinir `equals()` sans `hashCode()`.

## À retenir

- `assertEquals` compare avec `equals()`.
- Un `record` fournit `equals()` tout seul.
