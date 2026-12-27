---
mot: CANCEL
titre: "Future.cancel"
niveau: 2
voir_aussi: [FUTURE, THREAD, TIMEOUT, SIGNAL]
docs:
  - titre: "Javadoc – Future"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/Future.html
defis:
  - affirmation: "`get` sur une tâche annulée lève `CancellationException`."
    reponse: vrai
    explication: "Il n'y a pas de résultat."
    phrase: "`get` sur une tâche annulée lève une exception."
  - affirmation: "`cancel(true)` arrête de force n'importe quel thread."
    reponse: faux
    explication: "La tâche doit réagir à l'interruption."
    phrase: "Croire que `cancel(true)` tue le thread de force."
---

## Définition

`Future.cancel` **demande l'abandon d'une tâche asynchrone**. Avec `true`, un thread déjà lancé peut être interrompu, mais la tâche doit coopérer.

## Analogie

Annuler une commande : facile avant la préparation, moins une fois le plat sur le feu.

## En Java

```java
import java.util.concurrent.CompletableFuture;

class Demo {
    boolean annuler() {
        CompletableFuture<String> resultat = new CompletableFuture<>();
        resultat.cancel(true); // ici, le booléen n'interrompt aucun thread
        return resultat.isCancelled();
    }
}
```

## Pièges courants

- Croire que `cancel(true)` tue le thread de force.
- Appeler `get` après l'annulation sans prévoir `CancellationException`.

## À retenir

- L'interruption est une demande.
- `get` sur une tâche annulée lève une exception.
