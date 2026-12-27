---
mot: REJECT
titre: "RejectedExecutionException"
niveau: 3
voir_aussi: ["TASK", "FAILED"]
docs:
  - titre: "Spring Framework – Data Access"
    url: https://docs.spring.io/spring-framework/reference/data-access.html
defis:
  - affirmation: "Un pool saturé peut lever RejectedExecutionException."
    reponse: vrai
    explication: "La tâche n'est pas acceptée."
    phrase: "Pool plein ou fermé"
  - affirmation: "Un pool saturé accepte toujours la tâche en silence."
    reponse: faux
    explication: "Il peut la refuser et lever une exception."
    phrase: "Une tâche refusée est toujours relancée"
---

## Définition

Exception levée quand un pool d'exécution **refuse une tâche**, faute de place.

## Analogie

Comme un parking complet : le gardien renvoie la voiture suivante.

## En Java

```java
void demo(ExecutorService pool, Runnable tache) {
    pool.submit(tache); // peut lever l'exception si saturé
}
```

## Pièges courants

- Une tâche refusée est toujours relancée
- Le pool accepte toujours la tâche

## À retenir

- Pool plein ou fermé
- Gérer la saturation explicitement
