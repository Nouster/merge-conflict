---
mot: LATCH
titre: CountDownLatch
niveau: 2
voir_aussi: [THREAD, WAIT, ASYNC]
docs:
  - titre: "Javadoc – CountDownLatch"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CountDownLatch.html
defis:
  - affirmation: "Dans un test, mieux vaut borner l'attente d'un latch."
    reponse: vrai
    explication: "Le test ne reste pas bloqué."
    phrase: "Toujours borner l'attente."
  - affirmation: "Un latch peut être remis à sa valeur initiale."
    reponse: faux
    explication: "Il est à usage unique."
    phrase: "Un latch ne sert qu'une fois."
---

## Définition

Un **latch** (`CountDownLatch`) bloque les threads qui attendent tant que son **compteur n'est pas à zéro**. Un test l'utilise pour attendre un traitement asynchrone sans pause arbitraire.

## Analogie

Le départ d'une navette qui attend que tous les passagers inscrits soient montés.

## En Java

```java
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.Test;

class AsyncTest {
    @Test
    void attendLaFinDuTraitement() throws InterruptedException {
        CountDownLatch fini = new CountDownLatch(1);
        new Thread(fini::countDown).start();
        assertTrue(fini.await(1, TimeUnit.SECONDS)); // attente bornée
    }
}
```

## Pièges courants

- Appeler `await()` sans délai : le test peut ne jamais finir.
- Vouloir le réutiliser : le compteur ne remonte pas.

## À retenir

- Un latch ne sert qu'une fois.
- Toujours borner l'attente.
