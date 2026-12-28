---
mot: TASK
titre: "Tâche (TaskExecutor)"
niveau: 3
voir_aussi: ["REJECT", "AWAIT"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Une tâche soumise à un pool s'exécute dans un autre thread."
    reponse: vrai
    explication: "L'appelant n'attend pas forcément la fin."
    phrase: "Travail confié à un pool"
  - affirmation: "Une tâche soumise à un pool bloque toujours l'appelant."
    reponse: faux
    explication: "L'exécution est déléguée au pool."
    phrase: "Croire que l'appelant attend : la tâche s'exécute dans un autre thread."
---

## Définition

Unité de **travail à exécuter** dans un pool de threads, sans bloquer l'appelant.

## Analogie

Comme un ticket de cuisine remis à la brigade qui le prépare en parallèle.

## En Java

```java
void demo(ThreadPoolTaskExecutor pool) {
    pool.execute(() -> System.out.println("travail"));
}
```

## Pièges courants

- Croire que l'appelant attend : la tâche s'exécute dans un autre thread.
- Ignorer ses erreurs : une exception dans un pool passe facilement inaperçue.

## À retenir

- Travail confié à un pool
- Exécution asynchrone
