---
mot: ARGUMENT
titre: Argument
niveau: 2
voir_aussi: [PARAMETER, CAPTOR, ARG, METHOD]
docs:
  - titre: Javadoc – ArgumentCaptor
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/ArgumentCaptor.html
defis:
  - affirmation: "Le paramètre se déclare et l'argument se passe."
    reponse: vrai
    explication: "L'un est dans la signature, l'autre dans l'appel."
    phrase: "Le paramètre se déclare, l'argument se passe."
  - affirmation: "On peut mêler librement valeurs brutes et matchers dans un appel Mockito."
    reponse: faux
    explication: "Dès qu'un matcher est utilisé, tous les arguments doivent en être."
    phrase: "Mêler valeur brute et matcher Mockito dans un même appel : utiliser `eq(...)`."
---

## Définition

Un **argument** est la **valeur concrète passée lors d'un appel**, alors que le paramètre est la variable déclarée par la méthode. En test, on peut vérifier les arguments reçus par une doublure.

## Analogie

Un formulaire : la case « Nom » est le paramètre, ce qu'on y écrit est l'argument.

## En Java

```java
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

import org.junit.jupiter.api.Test;

interface Journal { void noter(String message); }

class JournalTest {
    @Test void noteLeMessage() {
        Journal journal = mock(Journal.class);
        journal.noter("ok");           // "ok" est l'argument
        verify(journal).noter("ok");
    }
}
```

## Pièges courants

- Confondre paramètre (déclaration) et argument (valeur passée).
- Mêler valeur brute et matcher Mockito dans un même appel : utiliser `eq(...)`.

## À retenir

- Le paramètre se déclare, l'argument se passe.
- Un captor permet d'examiner l'argument reçu.
