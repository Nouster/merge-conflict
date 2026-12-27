---
mot: RESET
titre: Reset d'une doublure
niveau: 2
voir_aussi: [MOCK, STUB, MOCKITO, AFTEREACH]
docs:
  - titre: Javadoc – Mockito
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "Il vaut mieux créer une doublure neuve pour chaque test."
    reponse: vrai
    explication: "Aucun état ne fuit d'un test à l'autre."
    phrase: "Il vaut mieux créer une doublure neuve pour chaque test."
  - affirmation: "La remise à zéro conserve les comportements programmés."
    reponse: faux
    explication: "Ils sont effacés aussi."
    phrase: "La remise à zéro efface aussi les `when`."
---

## Définition

`reset` **efface les comportements programmés et les appels enregistrés** d'un mock. La documentation le déconseille : il signale souvent un test qui vérifie trop de choses.

## Analogie

Effacer un tableau au milieu d'un cours au lieu d'en prendre un autre.

## En Java

```java
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.reset;
import static org.mockito.Mockito.verifyNoInteractions;

import java.util.List;

class Demo {
    void demo() {
        List<?> liste = mock(List.class);
        liste.size();
        reset(liste); // l'appel précédent est oublié
        verifyNoInteractions(liste);
    }
}
```

## Pièges courants

- Réutiliser un mock partagé et le remettre à zéro au lieu d'en créer un neuf.
- Croire que seuls les appels sont effacés, pas les comportements.

## À retenir

- Il vaut mieux créer une doublure neuve pour chaque test.
- La remise à zéro efface aussi les `when`.
