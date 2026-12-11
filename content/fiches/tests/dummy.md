---
mot: DUMMY
titre: Dummy
niveau: 2
voir_aussi: [DOUBLURE, STUB, FAKE]
docs:
  - titre: Martin Fowler – Mocks Aren't Stubs
    url: https://martinfowler.com/articles/mocksArentStubs.html
defis:
  - affirmation: "Un dummy remplit un paramètre mais n'est jamais utilisé."
    reponse: vrai
    explication: "La plus simple des doublures."
    phrase: "Remplit un paramètre, jamais utilisé."
  - affirmation: "Un dummy à qui l'on programme des réponses reste un dummy."
    reponse: faux
    explication: "C'est alors un stub."
    phrase: "Programmer des réponses sur un dummy : c'est alors un stub."
---

## Définition

Un **dummy** est une doublure passée **seulement pour remplir un paramètre** : le code testé ne l'utilise jamais. C'est la plus simple des cinq doublures (dummy, stub, spy, mock, fake).

## Analogie

Un mannequin assis à une table pour que la photo ait l'air pleine : personne ne lui parle.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;

import org.junit.jupiter.api.Test;

interface Journal {
    void ecrire(String ligne);
}

class Calculatrice {
    private final Journal journal;
    Calculatrice(Journal journal) { this.journal = journal; }
    int additionner(int a, int b) { return a + b; } // n'utilise pas le journal
}

class CalculatriceTest {
    @Test
    void additionne() {
        Journal dummy = mock(Journal.class); // jamais appelé : il remplit juste le constructeur
        assertEquals(5, new Calculatrice(dummy).additionner(2, 3));
    }
}
```

## Pièges courants

- Passer `null` à la place : le code peut changer et lever une NullPointerException plus tard.
- Programmer des réponses sur un dummy : c'est alors un stub.

## À retenir

- Remplit un paramètre, jamais utilisé.
- La plus simple des doublures.
