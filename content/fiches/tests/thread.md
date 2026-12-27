---
mot: THREAD
titre: "Thread"
niveau: 2
voir_aussi: [ASYNC, POOL, SYNC, ATOMIC]
docs:
  - titre: "Java Tutorials – Processes and Threads"
    url: https://docs.oracle.com/javase/tutorial/essential/concurrency/procthread.html
defis:
  - affirmation: "Deux threads d'un même processus partagent sa mémoire."
    reponse: vrai
    explication: "Seule la pile est propre à chacun."
    phrase: "Un thread partage la mémoire de son processus."
  - affirmation: "Une exception levée dans un autre thread fait toujours échouer le test."
    reponse: faux
    explication: "Elle peut se perdre : il faut la remonter au thread du test."
    phrase: "Croire qu'une exception levée dans un autre thread fait à coup sûr échouer le test."
---

## Définition

Un **thread** est un fil d'exécution à l'intérieur d'un processus, avec **sa propre pile mais une mémoire partagée**. En test, ce partage explique des échecs qui n'arrivent qu'une fois sur dix.

## Analogie

Plusieurs cuisiniers dans la même cuisine : chacun suit sa recette, mais tous puisent dans le même frigo.

## En Java

```java
class Exemple {
    public static void main(String[] args) throws InterruptedException {
        int[] compteur = {0};
        Thread autre = new Thread(() -> compteur[0]++); // écrit dans la mémoire partagée
        autre.start();
        autre.join(); // attendre avant de vérifier
        System.out.println(compteur[0]);
    }
}
```

## Pièges courants

- Vérifier un résultat sans attendre la fin du thread : le test devient instable.
- Croire qu'une exception levée dans un autre thread fait à coup sûr échouer le test.

## À retenir

- Un thread partage la mémoire de son processus.
- Attendre la fin du travail avant de vérifier.
