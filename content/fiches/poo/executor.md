---
mot: EXECUTOR
titre: ExecutorService
niveau: 3
voir_aussi: [THREAD, RUNNABLE, FUTURE, CONCURRENCE]
docs:
  - titre: The Java Tutorials – Exécuteurs
    url: https://docs.oracle.com/javase/tutorial/essential/concurrency/executors.html
defis:
  - affirmation: "Un `ExecutorService` crée un nouveau fil pour chaque tâche."
    reponse: faux
    explication: "Il réutilise un petit nombre de fils : c'est son intérêt."
    phrase: "Oublier `shutdown()` : le programme ne s'arrête jamais."
  - affirmation: "Il faut arrêter un `ExecutorService` avec `shutdown()`."
    reponse: vrai
    explication: "Sinon les fils restent actifs et le programme ne se termine pas."
    phrase: "Un pool de fils réutilisés."
---

## Définition

Un **`ExecutorService`** (*executor*) exécute des **tâches** avec un **ensemble de fils réutilisés**. On lui **soumet** une tâche ; il choisit le fil et rend un `Future`.

## Analogie

Une agence d'intérim : on lui confie le travail, elle envoie un employé disponible.

## En Java

```java
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

class Demo {
    void exemple() {
        ExecutorService pool = Executors.newFixedThreadPool(4);
        pool.submit(() -> System.out.println("tâche"));
        pool.shutdown();          // sans cela, le programme reste ouvert
    }
}
```

## Pièges courants

- Oublier `shutdown()` : le programme ne s'arrête jamais.
- Créer un pool à chaque requête : il faut le partager et le réutiliser.

## À retenir

- Un pool de fils réutilisés.
- Toujours `shutdown()`.
