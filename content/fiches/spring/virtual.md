---
mot: VIRTUAL
titre: Threads virtuels
niveau: 3
voir_aussi: [WEBFLUX, THREAD, EXECUTOR]
docs:
  - titre: Spring Boot – Virtual Threads
    url: https://docs.spring.io/spring-boot/reference/features/task-execution-and-scheduling.html#features.task-execution-and-scheduling.virtual-threads
defis:
  - affirmation: "Un thread virtuel est un thread du système d'exploitation, en plus léger."
    reponse: faux
    explication: "C'est un thread géré par la JVM, très peu coûteux."
    phrase: "Croire qu'ils accélèrent le calcul : ils aident l'attente, pas le processeur."
  - affirmation: "`spring.threads.virtual.enabled=true` sert les requêtes sur des threads virtuels (Java 21)."
    reponse: vrai
    explication: "Disponible depuis Spring Boot 3.2."
    phrase: "Un thread par requête, sans coût."
---

## Définition

Un **thread virtuel** est un **fil d'exécution géré par la JVM** (Java 21), si peu coûteux qu'on en crée un par requête, même pour du code bloquant. Boot 3.2 les active avec `spring.threads.virtual.enabled=true`.

## Analogie

Des gobelets en carton : on en prend un par client, sans craindre d'en manquer.

## En pratique

```properties
# requêtes servies par des threads virtuels (Java 21+)
spring.threads.virtual.enabled=true
```

## Pièges courants

- Croire qu'ils accélèrent le calcul : ils aident l'attente, pas le processeur.
- Les mélanger à un verrou `synchronized` long : le thread porteur est bloqué.

## À retenir

- Un thread par requête, sans coût.
- Pour l'attente, pas pour le calcul.
