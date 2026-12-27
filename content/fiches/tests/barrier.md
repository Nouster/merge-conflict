---
mot: BARRIER
titre: "Barrière de synchronisation"
niveau: 3
voir_aussi: [THREAD, LATCH, ASYNC]
docs:
  - titre: "Java API – CyclicBarrier"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CyclicBarrier.html
defis:
  - affirmation: "Une `CyclicBarrier` peut resservir après avoir libéré les threads."
    reponse: vrai
    explication: "D'où son nom."
    phrase: "Réutilisable, contrairement au `CountDownLatch`."
  - affirmation: "Un test concurrent réussi prouve qu'il n'y a aucune course."
    reponse: faux
    explication: "Il a pu avoir de la chance."
    phrase: "Croire qu'un test concurrent vert prouve l'absence de course."
---

## Définition

Une `CyclicBarrier` **bloque des threads jusqu'à ce qu'ils soient tous arrivés**. En test, elle les fait démarrer ensemble pour provoquer des accès concurrents.

## Analogie

Des coureurs derrière une corde : elle tombe quand tous sont là.

## En Java

```java
import java.util.concurrent.CyclicBarrier;

class Depart {
    static void lancer(Runnable action) throws InterruptedException {
        CyclicBarrier barriere = new CyclicBarrier(2);
        Runnable tache = () -> {
            try { barriere.await(); } catch (Exception e) { throw new IllegalStateException(e); }
            action.run();                       // les deux partent ensemble
        };
        Thread a = new Thread(tache);
        Thread b = new Thread(tache);
        a.start(); b.start();
        a.join(); b.join();
    }
}
```

## Pièges courants

- Annoncer plus de participants que de threads : tout le monde attend indéfiniment.
- Croire qu'un test concurrent vert prouve l'absence de course.

## À retenir

- Tous attendent le dernier.
- Réutilisable, contrairement au `CountDownLatch`.
