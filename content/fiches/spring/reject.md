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
    phrase: "Croire que la tâche sera relancée : par défaut, elle est perdue et une exception est levée."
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

- Croire que la tâche sera relancée : par défaut, elle est perdue et une exception est levée.
- Agrandir la file sans fin : la mémoire se remplit au lieu du refus.

## À retenir

- Pool plein ou fermé
- Gérer la saturation explicitement
