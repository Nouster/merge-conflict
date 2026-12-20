---
mot: EXECUTOR
titre: TaskExecutor
niveau: 3
voir_aussi: [ASYNC, THREAD, VIRTUAL]
docs:
  - titre: Spring Boot – Task Execution and Scheduling
    url: https://docs.spring.io/spring-boot/reference/features/task-execution-and-scheduling.html
defis:
  - affirmation: "Sans réglage, `@Async` crée un nouveau thread par appel."
    reponse: faux
    explication: "Boot fournit un pool par défaut."
    phrase: "Laisser la file illimitée : les tâches s'accumulent en mémoire."
  - affirmation: "On règle la taille du pool asynchrone avec `spring.task.execution.pool.*`."
    reponse: vrai
    explication: "Ou avec un bean `Executor`."
    phrase: "Un pool de threads réglable."
---

## Définition

Un **TaskExecutor** (ou `Executor`) est un **pool de threads qui exécute les tâches**, dont les méthodes `@Async`. Boot en fournit un, réglable avec `spring.task.execution.pool.*`.

## Analogie

Une équipe de livreurs : les commandes arrivent, on les distribue à ceux qui sont libres.

## En pratique

```properties
spring.task.execution.pool.core-size=4
spring.task.execution.pool.max-size=8
spring.task.execution.pool.queue-capacity=100
```

## Pièges courants

- Laisser la file illimitée : les tâches s'accumulent en mémoire.
- Un pool trop petit : les tâches attendent, trop grand : le processeur est saturé.

## À retenir

- Un pool de threads réglable.
- Borner la file.
