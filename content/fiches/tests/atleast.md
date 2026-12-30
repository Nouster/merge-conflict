---
mot: ATLEAST
titre: "atLeast()"
niveau: 2
voir_aussi: [ATMOST, TIMES, NEVER]
docs:
  - titre: "Javadoc – Mockito"
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "La vérification `times(n)` exige exactement n appels."
    reponse: vrai
    explication: "Ni plus ni moins."
    phrase: "`times(n)` : exactement n."
  - affirmation: "La vérification `atLeast(1)` détecte un envoi en double."
    reponse: faux
    explication: "Deux appels la satisfont."
    phrase: "Le choisir quand un appel en double serait un bug."
---

## Définition

**`atLeast(n)`** est un mode de vérification Mockito qui fixe **un plancher** : au moins n appels. En faire davantage reste accepté.

## Analogie

« Deux fruits par jour au moins » : un troisième ne pose aucun problème.

## En Java

```java
import static org.mockito.Mockito.atLeast;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

import java.util.List;

class Plancher {
    void exemple() {
        List<?> liste = mock(List.class);
        liste.clear();
        liste.clear();
        verify(liste, atLeast(1)).clear(); // 2 appels : accepté
    }
}
```

## Pièges courants

- Le choisir quand un appel en double serait un bug.
- Confondre avec `atMost(n)`, qui fixe un plafond.

## À retenir

- `atLeast(n)` : n appels ou plus.
- `times(n)` : exactement n.
