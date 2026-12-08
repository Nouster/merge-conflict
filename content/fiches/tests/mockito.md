---
mot: MOCKITO
titre: Mockito
niveau: 2
voir_aussi: [MOCK, SPY, STUB, DOUBLURE]
docs:
  - titre: Site officiel de Mockito
    url: https://site.mockito.org/
  - titre: Javadoc – Mockito
    url: https://javadoc.io/doc/org.mockito/mockito-core/latest/org/mockito/Mockito.html
defis:
  - affirmation: "Mockito accepte de mélanger valeurs exactes et `any()` dans un même appel."
    reponse: faux
    explication: "Mockito refuse."
    phrase: "Mélanger valeurs exactes et matchers (`any()`) dans un même appel : Mockito refuse."
  - affirmation: "On ne mocke jamais l'objet qu'on teste."
    reponse: vrai
    explication: "Seulement ses collaborateurs."
    phrase: "Mocker les collaborateurs, jamais l'objet testé."
---

## Définition

**Mockito** est la bibliothèque de doublures la plus utilisée en Java. Elle crée des mocks et des spies (`mock`, `spy`), programme leurs réponses (`when(...).thenReturn(...)`) et vérifie les appels (`verify`). Avec JUnit 5, l'extension `MockitoExtension` crée les doublures annotées `@Mock`.

## Analogie

Une boutique d'accessoires de théâtre : on y trouve en quelques secondes un faux téléphone, une fausse épée ou un faux journal, sans avoir à les fabriquer soi-même.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

interface Depot {
    Optional<String> emailDe(String client);
}

interface Mailer {
    void envoyer(String email);
}

class Relance {
    private final Depot depot;
    private final Mailer mailer;

    Relance(Depot depot, Mailer mailer) {
        this.depot = depot;
        this.mailer = mailer;
    }

    boolean relancer(String client) {
        Optional<String> email = depot.emailDe(client);
        email.ifPresent(mailer::envoyer);
        return email.isPresent();
    }
}

@ExtendWith(MockitoExtension.class)
class RelanceTest {
    @Mock Depot depot;
    @Mock Mailer mailer;

    @Test
    void neRelancePasUnClientInconnu() {
        when(depot.emailDe("inconnu")).thenReturn(Optional.empty());
        assertEquals(false, new Relance(depot, mailer).relancer("inconnu"));
        verify(mailer, never()).envoyer(anyString());
    }
}
```

## Pièges courants

- Mélanger valeurs exactes et matchers (`any()`) dans un même appel : Mockito refuse.
- Programmer des réponses inutiles : avec `MockitoExtension`, le mode strict signale les stubs jamais utilisés.
- Mocker la classe testée elle-même.

## À retenir

- `mock`, `when(...).thenReturn(...)`, `verify`.
- `@ExtendWith(MockitoExtension.class)` + `@Mock` avec JUnit 5.
- Mocker les collaborateurs, jamais l'objet testé.
