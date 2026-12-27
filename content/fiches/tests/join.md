---
mot: JOIN
titre: "Join"
niveau: 3
voir_aussi: [THREAD, AWAIT, LATCH, SYNC]
docs:
  - titre: "Javadoc – Thread"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html
defis:
  - affirmation: "Une limite de temps évite qu'une attente bloque le test sans fin."
    reponse: vrai
    explication: "`join` accepte une durée maximale."
    phrase: "Une limite de temps évite un test bloqué pour toujours."
  - affirmation: "Une exception du thread attendu est relancée par `Thread.join`."
    reponse: faux
    explication: "`Thread.join` ne la propage pas."
    phrase: "Croire que les exceptions du thread attendu remontent à celui qui attend."
---

## Définition

**join** **fait attendre la fin d'un autre fil d'exécution**. Dans un test, il garantit que le travail lancé en parallèle est terminé avant les assertions.

## Analogie

Attendre le dernier randonneur au refuge avant de compter le groupe.

## En Java

```java
class Attente {
    int total;

    int compter() throws InterruptedException {
        Thread t = new Thread(() -> total = 100);
        t.start();
        t.join(); // bloque jusqu'à la fin de t
        return total;
    }
}
```

## Pièges courants

- Remplacer l'attente par un `sleep` au hasard, ce qui rend le test instable.
- Croire que les exceptions du thread attendu remontent à celui qui attend.

## À retenir

- `join` bloque jusqu'à la fin du thread visé.
- Une limite de temps évite un test bloqué pour toujours.
