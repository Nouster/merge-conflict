---
mot: THREAD
titre: Thread
niveau: 3
voir_aussi: [RUNNABLE, SYNCHRONIZED, EXECUTOR, CONCURRENCE]
docs:
  - titre: The Java Tutorials – Les threads
    url: https://docs.oracle.com/javase/tutorial/essential/concurrency/threads.html
defis:
  - affirmation: "Appeler `run()` sur un `Thread` le lance en parallèle."
    reponse: faux
    explication: "Il faut appeler `start()` : `run()` s'exécute dans le fil courant."
    phrase: "Appeler `run()` à la place de `start()` : aucun parallélisme."
  - affirmation: "Les fils d'un même programme partagent la mémoire du tas."
    reponse: vrai
    explication: "Ils ont chacun leur pile, mais voient les mêmes objets."
    phrase: "Fils : pile propre, tas partagé."
---

## Définition

Un **`Thread`** est un **fil d'exécution** : une suite d'instructions qui s'exécute **en parallèle** des autres. Tous les fils d'un programme **partagent le tas**, chacun a **sa pile**.

## Analogie

Des cuisiniers dans la même cuisine : chacun suit sa recette, mais ils se partagent les ustensiles.

## En Java

```java
class Demo {
    void exemple() throws InterruptedException {
        Thread t = new Thread(() -> System.out.println("dans un autre fil"));
        t.start();      // lance le fil ; t.run() n'ouvrirait aucun fil
        t.join();       // attend la fin
    }
}
```

## Pièges courants

- Appeler `run()` à la place de `start()` : aucun parallélisme.
- Lancer un fil par tâche sans limite : l'ordinateur sature, un pool de fils est préférable.

## À retenir

- `start()` lance, `run()` exécute sur place.
- Fils : pile propre, tas partagé.
