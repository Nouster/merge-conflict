---
mot: RUNNABLE
titre: Runnable
niveau: 3
voir_aussi: [THREAD, LAMBDA, EXECUTOR, FUTURE]
docs:
  - titre: Oracle – Interface Runnable
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Runnable.html
defis:
  - affirmation: "`Runnable.run()` peut renvoyer un résultat."
    reponse: faux
    explication: "Elle renvoie `void` : pour un résultat, on utilise `Callable`."
    phrase: "Y lancer une exception vérifiée : `run()` n'en déclare aucune."
  - affirmation: "`Runnable` est une interface fonctionnelle."
    reponse: vrai
    explication: "Une lambda suffit : `() -> faire()`."
    phrase: "Une tâche : `run()`, sans résultat."
---

## Définition

**`Runnable`** est une interface à une seule méthode, **`run()`**, qui représente **une tâche** à exécuter, sans paramètre ni résultat. On la confie à un `Thread` ou à un `ExecutorService`.

## Analogie

Une fiche de mission : elle décrit le travail, pas qui le fera.

## En Java

```java
class Demo {
    void exemple() {
        Runnable tache = () -> System.out.println("tâche exécutée");
        new Thread(tache).start();
        tache.run();          // exécutée ici, dans le fil courant
    }
}
```

## Pièges courants

- Y lancer une exception vérifiée : `run()` n'en déclare aucune.
- Confondre la tâche (`Runnable`) et le fil qui l'exécute (`Thread`).

## À retenir

- Une tâche : `run()`, sans résultat.
- `Callable` quand on veut un résultat.
