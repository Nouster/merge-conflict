---
mot: FIXED
titre: "Clock.fixed"
niveau: 2
voir_aussi: [DATE, STATIC, STABLE, INJECT]
docs:
  - titre: "Javadoc – Clock"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/Clock.html
defis:
  - affirmation: "Sans horloge injectée, `LocalDate.now()` dépend du jour d'exécution."
    reponse: vrai
    explication: "Le test n'est pas déterministe."
    phrase: "Appeler `LocalDate.now()` sans horloge : la valeur dépend du jour d'exécution."
  - affirmation: "Une horloge figée avance pendant l'exécution du test."
    reponse: faux
    explication: "Elle renvoie toujours le même instant."
    phrase: "Attendre qu'une horloge figée avance pendant le test."
---

## Définition

`Clock.fixed` fournit une horloge qui **renvoie toujours le même instant**. Injectée dans le code, elle rend déterministe tout calcul lié au temps.

## Analogie

Une photo d'une pendule : on peut la regarder aussi longtemps qu'on veut, elle indique la même heure.

## En Java

```java
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;

class Demo {
    LocalDate jour() {
        Clock horloge = Clock.fixed(
            Instant.parse("2026-02-28T12:00:00Z"), ZoneOffset.UTC); // instant figé
        return LocalDate.now(horloge);
    }
}
```

## Pièges courants

- Appeler `LocalDate.now()` sans horloge : la valeur dépend du jour d'exécution.
- Attendre qu'une horloge figée avance pendant le test.

## À retenir

- Injecter un `Clock`.
- `fixed` fige, `system` suit le temps réel.
