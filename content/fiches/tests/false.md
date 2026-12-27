---
mot: "FALSE"
titre: "False"
niveau: 2
voir_aussi: [ASSERTFALSE, "TRUE", BOOLEAN]
docs:
  - titre: "Javadoc – Mockito"
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "Un mock Mockito non programmé répond `false` pour un `boolean`."
    reponse: vrai
    explication: "C'est la valeur par défaut."
    phrase: "Un mock renvoie `false` pour un booléen non programmé."
  - affirmation: "Tester le seul cas `false` suffit pour une condition."
    reponse: faux
    explication: "Il faut les deux issues."
    phrase: "Tester les deux issues d'une condition."
---

## Définition

`false` est l'une des deux valeurs d'un booléen. C'est aussi la **réponse par défaut d'un mock** Mockito pour un `boolean` non programmé, et la valeur qu'attend `assertFalse`.

## Analogie

Un interrupteur laissé sur arrêt tant que personne ne l'actionne.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.mockito.Mockito.mock;

import org.junit.jupiter.api.Test;

class StockTest {
    interface Stock { boolean disponible(String ref); }

    @Test
    void unMockNonProgrammeRepondFalse() {
        Stock stock = mock(Stock.class);
        assertFalse(stock.disponible("A1")); // valeur par défaut
    }
}
```

## Pièges courants

- Croire qu'un test vert prouve le refus : le mock non programmé répondait déjà `false`.
- N'écrire que le cas `false` et oublier le cas `true`.

## À retenir

- Un mock renvoie `false` pour un booléen non programmé.
- Tester les deux issues d'une condition.
