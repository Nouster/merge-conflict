---
mot: NOTIFY
titre: notify()
niveau: 2
voir_aussi: [THREAD, WAIT, LATCH]
docs:
  - titre: "Javadoc – Object.notify"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify()
defis:
  - affirmation: "`wait()` doit être appelé dans une boucle qui teste la condition."
    reponse: vrai
    explication: "Un réveil ne garantit pas la condition."
    phrase: "On attend toujours dans une boucle."
  - affirmation: "`notify()` réveille tous les threads en attente."
    reponse: faux
    explication: "Un seul."
    phrase: "`notify()` réveille un seul thread, `notifyAll()` les réveille tous."
---

## Définition

`notify()` **réveille un seul thread** parmi ceux qui attendent le moniteur d'un objet avec `wait()`, sans choisir lequel. Il s'appelle dans un bloc `synchronized` sur ce même objet.

## Analogie

Une sonnette dans une salle d'attente : une seule personne se lève, on ne sait pas laquelle.

## En Java

```java
class Boite {
    private String colis;

    synchronized void deposer(String c) {
        colis = c;
        notify(); // réveille un seul thread en attente
    }

    synchronized String retirer() throws InterruptedException {
        while (colis == null) {
            wait();
        }
        return colis;
    }
}
```

## Pièges courants

- Appeler `notify()` sans détenir le moniteur : `IllegalMonitorStateException`.
- Tester la condition avec `if` au lieu de `while` autour de `wait()`.

## À retenir

- `notify()` réveille un seul thread, `notifyAll()` les réveille tous.
- On attend toujours dans une boucle.
