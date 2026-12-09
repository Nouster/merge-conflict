---
mot: FUTURE
titre: Future
niveau: 3
voir_aussi: [EXECUTOR, RUNNABLE, THREAD, EXCEPTION]
docs:
  - titre: Oracle – Interface Future
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/Future.html
defis:
  - affirmation: "`Future.get()` renvoie le résultat immédiatement."
    reponse: faux
    explication: "Il bloque jusqu'à ce que le calcul soit terminé."
    phrase: "Appeler `get()` tout de suite : on perd le bénéfice du parallélisme."
  - affirmation: "Une exception lancée dans la tâche ressort au `get()`."
    reponse: vrai
    explication: "Elle arrive enveloppée dans une `ExecutionException`."
    phrase: "L'exception de la tâche ressort au `get()`."
---

## Définition

Un **`Future<T>`** représente le **résultat à venir** d'un calcul lancé dans un autre fil. `get()` **attend** que le résultat soit prêt ; `isDone()` demande s'il l'est.

## Analogie

Un ticket de pressing : le vêtement n'est pas prêt, mais le ticket permet de venir le chercher.

## En Java

```java
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

class Demo {
    void exemple() throws InterruptedException, ExecutionException {
        ExecutorService pool = Executors.newSingleThreadExecutor();
        Future<Integer> r = pool.submit(() -> 6 * 7);
        System.out.println(r.get());       // attend, puis affiche 42
        pool.shutdown();
    }
}
```

## Pièges courants

- Appeler `get()` tout de suite : on perd le bénéfice du parallélisme.
- Ignorer l'`ExecutionException` : l'erreur de la tâche passe inaperçue.

## À retenir

- Résultat à venir, `get()` bloque.
- L'exception de la tâche ressort au `get()`.
