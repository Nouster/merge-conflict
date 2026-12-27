---
mot: ATMOST
titre: "atMost()"
niveau: 2
voir_aussi: [ATLEAST, TIMES, NEVER]
docs:
  - titre: "Javadoc – Mockito"
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "La vérification `atMost(2)` réussit quand la méthode n'a jamais été appelée."
    reponse: vrai
    explication: "Zéro est sous le plafond."
    phrase: "Il accepte aussi zéro appel."
  - affirmation: "La vérification `atMost(1)` prouve que la méthode a été appelée."
    reponse: faux
    explication: "Elle accepte aussi zéro appel."
    phrase: "L'utiliser pour prouver qu'un appel a eu lieu : zéro appel passe."
---

## Définition

**`atMost(n)`** est un mode de vérification Mockito qui fixe **un plafond** : la méthode peut avoir été appelée de zéro à n fois. Au-delà, la vérification échoue.

## Analogie

Un ascenseur limité à quatre personnes : vide, il est en règle ; à cinq, il refuse.

## En Java

```java
import static org.mockito.Mockito.atMost;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

import java.util.List;

class Plafond {
    void exemple() {
        List<?> liste = mock(List.class);
        liste.clear();
        verify(liste, atMost(2)).clear(); // 0, 1 ou 2 appels acceptés
    }
}
```

## Pièges courants

- L'utiliser pour prouver qu'un appel a eu lieu : zéro appel passe.
- Le préférer à `times(n)` alors que le nombre exact est connu.

## À retenir

- `atMost(n)` : n appels au maximum.
- Il accepte aussi zéro appel.
