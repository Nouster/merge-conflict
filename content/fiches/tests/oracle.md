---
mot: ORACLE
titre: Oracle de test
niveau: 3
voir_aussi: [ATTENDU, PROPERTY, GOLDEN]
docs:
  - titre: Wikipédia – Test oracle
    url: https://en.wikipedia.org/wiki/Test_oracle
defis:
  - affirmation: "Un oracle de test est forcément une valeur écrite à la main."
    reponse: faux
    explication: "Ce peut être une règle, un autre programme ou une ancienne version."
    phrase: "Un oracle peut être une valeur, une règle ou un programme de référence."
  - affirmation: "Quand on ne connaît pas le résultat exact, une propriété peut servir d'oracle."
    reponse: vrai
    explication: "« Trier deux fois ne change rien. »"
    phrase: "Une propriété peut servir d'oracle."
---

## Définition

L'**oracle** d'un test est ce qui **dit si le résultat est juste** : une valeur attendue, une règle (« le résultat est trié »), un autre programme de référence, ou l'ancienne version. Le trouver est parfois la partie la plus dure du test.

## Analogie

Le corrigé d'un exercice : sans lui, impossible de savoir si la réponse est bonne.

## En Java

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class TriTest {
    static List<Integer> monTri(List<Integer> l) { List<Integer> c = new ArrayList<>(l); c.sort(null); return c; }

    @Test
    void memeResultatQueLaBibliotheque() {
        List<Integer> entree = List.of(5, 1, 4);
        List<Integer> oracle = new ArrayList<>(entree);
        Collections.sort(oracle);                       // oracle : une implémentation de référence
        assertEquals(oracle, monTri(entree));
    }
}
```

## Pièges courants

- Recopier la sortie du programme comme attendu : l'oracle valide le bug.
- Croire qu'on ne peut pas tester sans connaître la valeur exacte.

## À retenir

- Un oracle peut être une valeur, une règle ou un programme de référence.
- Une propriété peut servir d'oracle.
