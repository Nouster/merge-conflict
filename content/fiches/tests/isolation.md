---
mot: ISOLATION
titre: Isolation des tests
niveau: 2
voir_aussi: [DOUBLURE, FIXTURE, BOUCHON]
docs:
  - titre: Martin Fowler – Eradicating Non-Determinism in Tests
    url: https://martinfowler.com/articles/nonDeterminism.html
defis:
  - affirmation: "Appeler `LocalDate.now()` dans le code testé n'affecte pas les tests."
    reponse: faux
    explication: "Le résultat change selon la date ; on injecte un `Clock`."
    phrase: "Appeler `LocalDate.now()` directement : le test change de résultat selon la date."
  - affirmation: "Un test isolé donne le même résultat dans n'importe quel ordre."
    reponse: vrai
    explication: "Partout, à chaque fois."
    phrase: "Même résultat partout, à chaque fois, dans n'importe quel ordre."
---

## Définition

Un test est **isolé** quand son résultat ne dépend que de lui : ni des autres tests, ni de l'ordre d'exécution, ni de l'heure, ni du réseau. On l'obtient avec une fixture neuve par test et des doublures pour ce qui est extérieur (horloge, base, API). Un test isolé donne le même résultat partout, à chaque fois.

## Analogie

Une expérience de laboratoire sous cloche : on contrôle la température, la lumière et l'air pour que seul le facteur étudié change.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import org.junit.jupiter.api.Test;

class Abonnement {
    private final Clock horloge;

    Abonnement(Clock horloge) { this.horloge = horloge; }

    boolean expire(LocalDate fin) {
        return LocalDate.now(horloge).isAfter(fin);
    }
}

class AbonnementTest {
    @Test
    void expireLeLendemainDeLaFin() {
        // Une horloge figée : le test ne dépend plus du jour où on le lance
        Clock horloge = Clock.fixed(Instant.parse("2026-03-02T10:00:00Z"), ZoneOffset.UTC);
        assertEquals(true, new Abonnement(horloge).expire(LocalDate.of(2026, 3, 1)));
    }
}
```

## Pièges courants

- Appeler `LocalDate.now()` directement : le test change de résultat selon la date.
- Partager un état `static` entre tests : ils dépendent de leur ordre.
- Appeler une vraie API dans un test unitaire.

## À retenir

- Même résultat partout, à chaque fois, dans n'importe quel ordre.
- Injecter l'horloge (`Clock`) et les dépendances externes.
- Une fixture neuve par test.
