---
mot: FLAKY
titre: Test instable (flaky)
niveau: 3
voir_aussi: [ISOLATION, INTEGRATION, CHARGE]
docs:
  - titre: Martin Fowler – Eradicating Non-Determinism in Tests
    url: https://martinfowler.com/articles/nonDeterminism.html
  - titre: JUnit 5 User Guide – Repeated Tests
    url: https://docs.junit.org/5.13.0/user-guide/#writing-tests-repeated-tests
defis:
  - affirmation: "Un `sleep` plus long corrige un test flaky."
    reponse: faux
    explication: "Le test devient lent et reste instable."
    phrase: "Corriger avec un `sleep` plus long : le test devient lent et reste instable."
  - affirmation: "Un test instable est un bug à corriger."
    reponse: vrai
    explication: "Dans le test ou dans le code."
    phrase: "Un test instable est un bug à corriger, dans le test ou dans le code."
---

## Définition

Un test **flaky** (instable) passe ou échoue au hasard, sans que le code change. Causes fréquentes : dépendance à l'heure ou à l'ordre des tests, code asynchrone attendu avec un `sleep`, données partagées, service externe. Un seul test instable suffit à faire perdre confiance dans toute la suite.

## Analogie

Un détecteur de fumée qui sonne parfois sans raison : au bout de quelques fausses alertes, plus personne ne réagit quand il sonne pour de vrai.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.RepeatedTest;

class Calcul {
    static CompletableFuture<Integer> carreAsync(int n) {
        return CompletableFuture.supplyAsync(() -> n * n);
    }
}

class CalculTest {
    @RepeatedTest(100)   // répéter le test aide à révéler l'instabilité
    void attendLeResultatSansSleep() throws Exception {
        // Instable : Thread.sleep(10) puis lire le résultat. Stable : attendre explicitement.
        int resultat = Calcul.carreAsync(7).get(1, TimeUnit.SECONDS);
        assertEquals(49, resultat);
    }
}
```

## Pièges courants

- Relancer le pipeline jusqu'à ce qu'il passe : le problème reste et s'aggrave.
- Corriger avec un `sleep` plus long : le test devient lent et reste instable.
- Désactiver le test sans ticket ni date : il ne reviendra jamais.

## À retenir

- Un test instable est un bug à corriger, dans le test ou dans le code.
- Attendre un événement, jamais une durée.
- Le mettre en quarantaine en attendant, avec un ticket.
