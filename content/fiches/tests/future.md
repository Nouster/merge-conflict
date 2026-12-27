---
mot: FUTURE
titre: Future
niveau: 2
voir_aussi: [ASYNC, TIMEOUT, THREAD, WAIT]
docs:
  - titre: Java – Future
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/Future.html
defis:
  - affirmation: "Dans un test, il faut borner l'attente du résultat."
    reponse: vrai
    explication: "Un délai évite qu'un blocage fige la suite."
    phrase: "Toujours borner l'attente dans un test."
  - affirmation: "Une erreur du calcul surgit seule, même sans lire le résultat."
    reponse: faux
    explication: "Elle est conservée et relancée à la lecture."
    phrase: "Croire qu'une erreur du calcul surgit seule : elle apparaît à la lecture, dans une `ExecutionException`."
---

## Définition

Un **Future** représente **le résultat d'un calcul asynchrone, peut-être pas encore disponible**. On le récupère avec `get`, qui bloque jusqu'à la fin ou jusqu'à un délai maximum.

## Analogie

Le ticket d'un pressing : on repart avec, et on l'échange contre le linge quand il est prêt.

## En Java

```java
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

class CalculTest {
    @Test void donneLeResultat() throws Exception {
        CompletableFuture<Integer> somme = CompletableFuture.supplyAsync(() -> 2 + 3);
        Assertions.assertEquals(5, somme.get(1, TimeUnit.SECONDS)); // attente bornée
    }
}
```

## Pièges courants

- Appeler `get()` sans délai dans un test : un blocage fige toute la suite.
- Croire qu'une erreur du calcul surgit seule : elle apparaît à la lecture, dans une `ExecutionException`.

## À retenir

- Un Future est une promesse de résultat.
- Toujours borner l'attente dans un test.
