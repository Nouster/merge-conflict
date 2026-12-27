---
mot: DAEMON
titre: "Daemon"
niveau: 2
voir_aussi: [THREAD, GRADLE, EXIT, SERVER]
docs:
  - titre: "Javadoc – Thread"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html
defis:
  - affirmation: "Un daemon peut être coupé en plein travail à l'arrêt de la JVM."
    reponse: vrai
    explication: "La JVM ne l'attend pas."
    phrase: "Confier une écriture importante à un daemon : elle peut être coupée net."
  - affirmation: "La JVM attend toujours la fin des threads daemon."
    reponse: faux
    explication: "Elle s'arrête sans les attendre."
    phrase: "Un daemon ne retient pas la JVM."
---

## Définition

Un thread daemon travaille en arrière-plan et **n'empêche pas la JVM de s'arrêter**. Le mot désigne aussi un processus qui reste actif pour servir des demandes, comme le Gradle Daemon.

## Analogie

La musique d'ambiance d'un magasin : quand le dernier client part, on coupe sans attendre la fin du morceau.

## En Java

```java
class Demo {
    Thread surveillance() {
        Thread t = new Thread(() -> {
            while (!Thread.currentThread().isInterrupted()) {
                Thread.onSpinWait();
            }
        });
        t.setDaemon(true); // à régler avant start()
        t.start();
        return t;
    }
}
```

## Pièges courants

- Confier une écriture importante à un daemon : elle peut être coupée net.
- Appeler `setDaemon` après `start`, ce qui lève une exception.

## À retenir

- Un daemon ne retient pas la JVM.
- Il se configure avant le démarrage.
