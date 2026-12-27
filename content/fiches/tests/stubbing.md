---
mot: STUBBING
titre: "Stubbing"
niveau: 2
voir_aussi: [STUB, ANSWER, THENTHROW, MOCK]
docs:
  - titre: "Javadoc – Mockito"
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "Sur un espion, `when` exécute la vraie méthode."
    reponse: vrai
    explication: "`doReturn` l'évite."
    phrase: "Utiliser `when` sur un espion : la vraie méthode s'exécute, préférer `doReturn`."
  - affirmation: "La réponse d'une doublure se programme après l'action testée."
    reponse: faux
    explication: "Elle se programme avant, la vérification vient après."
    phrase: "Stubbing : avant l'action."
---

## Définition

Le stubbing consiste à **programmer ce qu'une doublure répondra** avant d'exécuter le code testé. Il contrôle les entrées indirectes, alors que la vérification observe les appels après coup.

## Analogie

Donner son texte à un figurant avant la scène : quand on lui pose telle question, il répond telle phrase.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
interface Stock { int quantite(); }
class StubbingTest {
    @Test
    void repondCeQuOnAPrevu() {
        Stock stock = mock(Stock.class);
        when(stock.quantite()).thenReturn(3); // stubbing
        assertEquals(3, stock.quantite());
    }
}
```

## Pièges courants

- Programmer une réponse puis vérifier le même appel : c'est souvent redondant.
- Utiliser `when` sur un espion : la vraie méthode s'exécute, préférer `doReturn`.

## À retenir

- Stubbing : avant l'action.
- Vérification : après l'action.
