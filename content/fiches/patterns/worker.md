---
mot: "WORKER"
titre: "Travailleur"
niveau: 2
voir_aussi: ["VALUE", "TIMEOUT", "BREAKER"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un pool de travailleurs borne la concurrence."
    reponse: vrai
    explication: "La file attend."
    phrase: "Un pool limite les threads."
  - affirmation: "Chaque tâche exige son propre thread neuf."
    reponse: faux
    explication: "Le pool les partage."
    phrase: "Créer un thread par tâche."
---

## Définition

Un **travailleur** **traite les tâches** d'une file, souvent à plusieurs.

## Analogie

Les guichets qui prennent le client suivant.

## En Java

```java
class Worker implements Runnable {
    private final java.util.Queue<Runnable> jobs = new java.util.ArrayDeque<>();
    public void run() { Runnable j = jobs.poll(); if (j != null) j.run(); }   // prend une tâche
}
```

## Pièges courants

- Créer un thread par tâche.
- Laisser une erreur tuer le worker.

## À retenir

- Un pool limite les threads.
- La file absorbe les pics.
