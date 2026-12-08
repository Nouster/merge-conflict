---
mot: SPY
titre: Spy
niveau: 2
voir_aussi: [MOCK, MOCKITO, DOUBLURE]
docs:
  - titre: Javadoc – Mockito
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
  - titre: Martin Fowler – Test Double
    url: https://martinfowler.com/bliki/TestDouble.html
defis:
  - affirmation: "`when(spy.get(0))` n'appelle pas la vraie méthode."
    reponse: faux
    explication: "Elle est appelée pendant la préparation : utiliser `doReturn(...).when(spy)`."
    phrase: "Écrire `when(spy.get(0))` : la vraie méthode est appelée pendant la préparation et peut lever une exception. Utiliser `doReturn(...).when(spy)`."
  - affirmation: "Un spy travaille sur une copie de l'objet passé."
    reponse: vrai
    explication: "Pas sur l'objet lui-même."
    phrase: "Oublier qu'un spy travaille sur une copie de l'objet passé."
---

## Définition

Un **spy** enveloppe un **vrai objet** : ses méthodes s'exécutent normalement, mais on peut observer les appels et en remplacer quelques-unes. Avec Mockito, `spy(objet)` le crée, et `doReturn(...).when(spy).methode()` remplace une méthode précise.

## Analogie

Un micro caché sur un vrai employé : il fait son travail normalement, mais on peut écouter tout ce qu'il dit.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.spy;
import static org.mockito.Mockito.verify;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

class SpyTest {
    @Test
    void observeUneVraieListe() {
        List<String> liste = spy(new ArrayList<>());
        liste.add("a");                         // vraie méthode appelée
        verify(liste).add("a");                 // et observée
        assertEquals(1, liste.size());

        doReturn(100).when(liste).size();       // une seule méthode remplacée
        assertEquals(100, liste.size());
    }
}
```

## Pièges courants

- Écrire `when(spy.get(0))` : la vraie méthode est appelée pendant la préparation et peut lever une exception. Utiliser `doReturn(...).when(spy)`.
- Utiliser un spy pour contourner une classe mal conçue au lieu de la découper.
- Oublier qu'un spy travaille sur une copie de l'objet passé.

## À retenir

- Spy = vrai objet + observation.
- `doReturn().when(spy)` pour remplacer une méthode.
- Souvent le signe qu'une classe en fait trop.
