---
mot: TIMEZONE
titre: "Fuseau horaire"
niveau: 3
voir_aussi: [DATE, LOCALE, NOW, FLAKY]
docs:
  - titre: "Playwright – Emulation"
    url: https://playwright.dev/docs/emulation
defis:
  - affirmation: "Un test doit imposer son fuseau."
    reponse: vrai
    explication: "Sinon il dépend de la machine."
    phrase: "Imposer le fuseau dans le test."
  - affirmation: "La CI a forcément le même fuseau que le poste du développeur."
    reponse: faux
    explication: "Elle est souvent en UTC."
    phrase: "Supposer que la CI a le même fuseau que le poste du développeur."
---

## Définition

Le fuseau horaire **détermine l'heure locale tirée d'un instant**. Un test qui dépend de celui de la machine peut passer sur un poste et échouer en CI.

## Analogie

Deux horloges d'aéroport : le même instant, deux heures, parfois deux dates.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.*;
import org.junit.jupiter.api.Test;

class JourTest {
    @Test
    void jourAParis() {
        Instant instant = Instant.parse("2026-01-01T23:30:00Z");
        Clock horloge = Clock.fixed(instant, ZoneId.of("Europe/Paris")); // fuseau imposé
        assertEquals(LocalDate.of(2026, 1, 2), LocalDate.now(horloge));
    }
}
```

## Pièges courants

- Appeler `LocalDate.now()` sans `Clock` dans le code testé.
- Supposer que la CI a le même fuseau que le poste du développeur.

## À retenir

- Stocker des instants, afficher des heures locales.
- Imposer le fuseau dans le test.
