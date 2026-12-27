---
mot: TIMEOUT
titre: "Timeout (délai maximal)"
niveau: 1
voir_aussi: [WAIT, SLEEP, FAIL]
docs:
  - titre: "Playwright – Timeouts"
    url: https://playwright.dev/docs/test-timeouts
defis:
  - affirmation: "Un dépassement fait échouer le test."
    reponse: vrai
    explication: "Le lanceur le marque en échec."
    phrase: "Un dépassement fait échouer le test."
  - affirmation: "Un test limité à 2 secondes attend toujours 2 secondes."
    reponse: faux
    explication: "C'est une limite, pas une pause."
    phrase: "Confondre un délai maximal avec une pause : le test n'attend pas jusqu'au bout."
---

## Définition

Un **timeout** est la **durée maximale accordée** à une opération avant l'abandon. Il évite qu'un test bloqué immobilise toute la suite.

## Analogie

Le sablier d'un jeu : quand il est vide, le tour est perdu.

## En Java

```java
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
class CalculTest {
  @Test
  @Timeout(value = 2, unit = TimeUnit.SECONDS) // échec au-delà
  void calculRapide() {
    Math.sqrt(2);
  }
}
```

## Pièges courants

- Augmenter le délai à chaque échec sans chercher pourquoi c'est lent.
- Confondre un délai maximal avec une pause : le test n'attend pas jusqu'au bout.

## À retenir

- Timeout = limite, pas pause.
- Un dépassement fait échouer le test.
