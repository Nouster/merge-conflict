---
mot: STALL
titre: "Blocage sans progression"
niveau: 3
voir_aussi: [TIMEOUT, DEAD, LOCK, PIPELINE]
docs:
  - titre: "JUnit – Timeouts"
    url: https://docs.junit.org/current/user-guide/#writing-tests-declarative-timeouts
defis:
  - affirmation: "Un thread dump aide à voir ce qu'attend un test bloqué."
    reponse: vrai
    explication: "Il liste les threads et leurs verrous."
    phrase: "Un thread dump montre qui attend quoi."
  - affirmation: "Relancer le job suffit à corriger un blocage."
    reponse: faux
    explication: "La cause reste en place."
    phrase: "Relancer le job sans lire l'état des threads : le blocage reviendra."
---

## Définition

Un stall est **un travail qui n'avance plus sans pour autant échouer**. Seul un délai maximal transforme ce silence en échec lisible.

## Analogie

Une file de caisse immobile : personne ne part, personne ne signale de panne.

## En Java

```java
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;

class AttenteTest {
    @Test
    @Timeout(value = 5, unit = TimeUnit.SECONDS) // échoue au lieu de bloquer
    void attendLeSignal() throws InterruptedException {
        CountDownLatch signal = new CountDownLatch(1);
        signal.countDown();
        signal.await();
    }
}
```

## Pièges courants

- Relancer le job sans lire l'état des threads : le blocage reviendra.
- Mettre un délai de plusieurs heures : le runner reste occupé pour rien.

## À retenir

- Poser un délai sur les tests et sur les jobs.
- Un thread dump montre qui attend quoi.
