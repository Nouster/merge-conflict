---
mot: STUBS
titre: Stubs
niveau: 2
voir_aussi: [STUB, MOCK, FAKE]
docs:
  - titre: Martin Fowler – Mocks Aren't Stubs
    url: https://martinfowler.com/articles/mocksArentStubs.html
defis:
  - affirmation: "Un stub sert à fournir des réponses au code testé."
    reponse: vrai
    explication: "Il pilote les entrées indirectes."
    phrase: "Un stub sert à fournir des réponses au code testé."
  - affirmation: "Il faut vérifier par `verify` chaque réponse préparée."
    reponse: faux
    explication: "Le résultat obtenu suffit d'ordinaire."
    phrase: "Vérifier par `verify` chaque réponse préparée."
---

## Définition

Les stubs sont des doublures qui **fournissent des réponses préparées** au code testé. Ils pilotent les entrées indirectes, sans juger les appels.

## Analogie

Des figurants qui récitent leur réplique, sans noter ce que fait l'acteur principal.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import java.util.List;
import org.junit.jupiter.api.Test;

class PanierTest {
    @Test
    void liTaTaille() {
        List<?> articles = mock(List.class);
        when(articles.size()).thenReturn(3); // réponse préparée
        assertEquals(3, articles.size());
    }
}
```

## Pièges courants

- Programmer des réponses que le test n'utilise jamais.
- Vérifier par `verify` chaque réponse préparée.

## À retenir

- Un stub sert à fournir des réponses au code testé.
- Vérifier le résultat obtenu.
