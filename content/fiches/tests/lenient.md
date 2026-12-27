---
mot: LENIENT
titre: "Mode lenient de Mockito"
niveau: 3
voir_aussi: [STRICT, STUBBING, MOCKITO, UNUSED]
docs:
  - titre: "Javadoc – Mockito"
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "`lenient()` peut ne concerner qu'un seul stubbing."
    reponse: vrai
    explication: "Le reste du test reste strict."
    phrase: "`lenient()` vise un seul stubbing."
  - affirmation: "Passer toute la classe en lenient est la bonne réponse à un stub inutilisé."
    reponse: faux
    explication: "Mieux vaut supprimer le stub."
    phrase: "Passer toute la classe en mode lenient pour faire taire une erreur : les stubs morts s'accumulent."
---

## Définition

`lenient()` **assouplit la vérification stricte des stubs** : un stub inutilisé ne fait plus échouer le test. À réserver aux préparations partagées dont certains tests n'ont pas besoin.

## Analogie

Un invité annoncé qui ne vient pas : on tolère pour celui-là, sans ouvrir la porte à tous.

## En Java

```java
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.mock;

import java.util.List;
import org.junit.jupiter.api.BeforeEach;

class CatalogueTest {
    List<String> noms;
    @SuppressWarnings("unchecked")
    @BeforeEach
    void preparer() {
        noms = mock(List.class);
        lenient().when(noms.size()).thenReturn(3); // pas utilisé partout
    }
}
```

## Pièges courants

- Passer toute la classe en mode lenient pour faire taire une erreur : les stubs morts s'accumulent.
- Ignorer `PotentialStubbingProblem` : il signale souvent un mauvais argument.

## À retenir

- Le mode strict de `MockitoExtension` signale les stubs inutiles.
- `lenient()` vise un seul stubbing.
