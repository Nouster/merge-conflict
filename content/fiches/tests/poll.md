---
mot: POLL
titre: Méthode poll
niveau: 2
voir_aussi: [POLLING, TIMEOUT, WAIT]
docs:
  - titre: Java – BlockingQueue
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/BlockingQueue.html
defis:
  - affirmation: "Un retour `null` signifie que rien n'est arrivé."
    reponse: vrai
    explication: "La méthode ne lève pas d'exception à l'expiration."
    phrase: "Un retour `null` signifie que rien n'est arrivé."
  - affirmation: "`take` abandonne après un délai, comme `poll`."
    reponse: faux
    explication: "`take` attend sans limite."
    phrase: "Confondre avec `take`, qui attend sans limite de temps."
---

## Définition

`poll` **retire la tête d'une file** et renvoie `null` si elle est vide. Sur une `BlockingQueue`, on peut **lui donner un délai d'attente**, pratique pour tester un traitement asynchrone.

## Analogie

Guetter un colis au guichet pendant cinq minutes, puis repartir les mains vides.

## En Java

```java
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;

class FileTest {
    @Test void recoitLeMessage() throws InterruptedException {
        BlockingQueue<String> file = new LinkedBlockingQueue<>();
        new Thread(() -> file.add("ok")).start();
        Assertions.assertEquals("ok", file.poll(1, TimeUnit.SECONDS)); // attente bornée
    }
}
```

## Pièges courants

- Confondre avec `take`, qui attend sans limite de temps.
- Oublier que `null` signale l'absence d'élément.

## À retenir

- `poll` avec délai ne bloque pas indéfiniment.
- Un retour `null` signifie que rien n'est arrivé.
