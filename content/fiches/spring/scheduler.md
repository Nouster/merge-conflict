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
    phrase: "Il ne fait qu'un déclenchement, jamais répété"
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

- Il ne fait qu'un déclenchement, jamais répété
- Le pool de planification est toujours grand

## À retenir

- Déclenche les @Scheduled
- Pool à dimensionner
