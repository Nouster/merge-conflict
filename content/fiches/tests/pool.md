---
mot: POOL
titre: "Pool (réserve de ressources)"
niveau: 2
voir_aussi: [THREAD, FORKS, DATABASE, TIMEOUT]
docs:
  - titre: "Javadoc – ExecutorService"
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html
defis:
  - affirmation: "Une ressource jamais rendue peut bloquer les demandes suivantes."
    reponse: vrai
    explication: "La réserve finit vide."
    phrase: "Oublier de rendre la ressource : le pool s'épuise et les tests se bloquent."
  - affirmation: "Agrandir un pool accélère dans tous les cas."
    reponse: faux
    explication: "La machine ou la base peuvent saturer."
    phrase: "Croire qu'un pool plus grand accélère toujours les choses."
---

## Définition

Un pool est **une réserve de ressources coûteuses qu'on prête puis qu'on récupère** : threads, connexions, navigateurs. Il borne la consommation et évite de tout recréer à chaque demande.

## Analogie

Les vélos en libre-service : on en prend un, on le rapporte, le suivant le réutilise.

## En Java

```java
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

class Demo {
    void lancer() {
        ExecutorService pool = Executors.newFixedThreadPool(2); // deux threads réutilisés
        try {
            for (int i = 0; i < 5; i++) {
                pool.submit(() -> System.out.println(Thread.currentThread().getName()));
            }
        } finally {
            pool.shutdown();
        }
    }
}
```

## Pièges courants

- Oublier de rendre la ressource : le pool s'épuise et les tests se bloquent.
- Croire qu'un pool plus grand accélère toujours les choses.

## À retenir

- On emprunte puis on rend.
- La taille borne le parallélisme.
