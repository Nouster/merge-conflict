---
mot: SCHEDULER
titre: "TaskScheduler"
niveau: 3
voir_aussi: ["CIRCUIT", "REDUCE"]
docs:
  - titre: "Spring Boot – Packaging"
    url: https://docs.spring.io/spring-boot/reference/packaging/index.html
defis:
  - affirmation: "Par défaut, les tâches @Scheduled partagent un seul thread."
    reponse: vrai
    explication: "Une tâche longue retarde donc les autres."
    phrase: "Déclenche les @Scheduled"
  - affirmation: "Les tâches @Scheduled s'exécutent toujours en parallèle par défaut."
    reponse: faux
    explication: "Un seul thread est utilisé par défaut."
    phrase: "Oublier la taille du pool : par défaut, un seul thread, une tâche longue retarde les autres."
---

## Définition

Composant qui **déclenche des tâches** à intervalle fixe ou à heure fixe, via `@Scheduled`.

## Analogie

Comme un réveil qui sonne à heure fixe ou toutes les heures.

## En pratique

```properties
spring.task.scheduling.pool.size=4 # tâches planifiées en parallèle
```

## Pièges courants

- Croire qu'il ne déclenche qu'une fois : il répète la tâche à chaque échéance.
- Oublier la taille du pool : par défaut, un seul thread, une tâche longue retarde les autres.

## À retenir

- Déclenche les @Scheduled
- Pool à dimensionner
