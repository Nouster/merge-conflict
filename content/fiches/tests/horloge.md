---
mot: HORLOGE
titre: Horloge injectée
niveau: 2
voir_aussi: [DOUBLURE, FIXTURE, FLAKY]
docs:
  - titre: Documentation Java – Clock
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/Clock.html
defis:
  - affirmation: "Un code qui appelle `LocalDate.now()` se teste facilement à n'importe quelle date."
    reponse: faux
    explication: "Il dépend du jour réel."
    phrase: "Un code qui appelle `now()` dépend du jour réel."
  - affirmation: "Avec une horloge passée en paramètre, le test choisit la date."
    reponse: vrai
    explication: "`Clock.fixed(…)`."
    phrase: "Avec une horloge injectée, le test choisit la date."
---

## Définition

Un code qui lit l'heure avec `now()` dépend du **jour réel** : ses tests changent de résultat selon la date. On lui **injecte** plutôt une **horloge** (`java.time.Clock`) ; en test, on lui donne une horloge **figée**.

## Analogie

Une pièce de théâtre : on règle l'horloge du décor sur l'heure de la scène, pas sur l'heure de la salle.

## En Java

```java
import java.time.*;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SoldesTest {
    static boolean enSoldes(Clock horloge) {
        return LocalDate.now(horloge).getMonth() == Month.JANUARY;
    }

    @Test
    void enJanvier() {
        Clock figee = Clock.fixed(Instant.parse("2025-01-15T10:00:00Z"), ZoneOffset.UTC);   // date choisie
        assertTrue(enSoldes(figee));
    }
}
```

## Pièges courants

- Appeler `LocalDate.now()` sans horloge dans du code à tester.
- Écrire un test qui ne passe qu'un jour précis de l'année.

## À retenir

- Un code qui appelle `now()` dépend du jour réel.
- Avec une horloge injectée, le test choisit la date.
