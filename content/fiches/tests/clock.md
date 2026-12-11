---
mot: CLOCK
titre: java.time.Clock
niveau: 3
voir_aussi: [HORLOGE, FUSEAU, FLAKY]
docs:
  - titre: Documentation Java – Clock
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/Clock.html
defis:
  - affirmation: "`Clock.systemUTC()` permet d'écrire des tests indépendants de l'heure."
    reponse: faux
    explication: "C'est l'heure réelle ; en test on utilise `Clock.fixed`."
    phrase: "En test, on utilise `Clock.fixed` ou `Clock.offset`."
  - affirmation: "`Clock.offset` décale une horloge pour simuler le passage du temps."
    reponse: vrai
    explication: "Par exemple, une heure plus tard."
    phrase: "`Clock.offset` simule le passage du temps."
---

## Définition

`java.time.Clock` est la classe d'**horloge** de Java. On la **passe en paramètre** au code qui a besoin de l'heure ; en test, on donne une horloge **figée** (`Clock.fixed`) ou **décalée** (`Clock.offset`) pour des résultats stables.

## Analogie

Une montre de théâtre : on la règle sur l'heure de la scène, et on peut l'avancer d'une heure à l'entracte.

## En Java

```java
import java.time.*;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertTrue;

class JetonTest {
    record Jeton(Instant expire) { boolean valide(Clock c) { return Instant.now(c).isBefore(expire); } }

    @Test
    void expireApresUneHeure() {
        Clock maintenant = Clock.fixed(Instant.parse("2025-01-01T10:00:00Z"), ZoneOffset.UTC);
        Clock plusTard = Clock.offset(maintenant, Duration.ofHours(2));   // le temps « passe »
        Jeton j = new Jeton(Instant.parse("2025-01-01T11:00:00Z"));
        assertTrue(j.valide(maintenant) && !j.valide(plusTard));
    }
}
```

## Pièges courants

- Appeler `Instant.now()` sans horloge : le test dépend de l'heure réelle.
- Croire que `Clock.systemUTC()` rend un test stable.

## À retenir

- En test, on utilise `Clock.fixed` ou `Clock.offset`.
- `Clock.offset` simule le passage du temps.
