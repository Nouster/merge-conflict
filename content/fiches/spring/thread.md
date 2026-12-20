---
mot: THREAD
titre: Thread
niveau: 3
voir_aussi: [ASYNC, EXECUTOR, VIRTUAL]
docs:
  - titre: Oracle – Concurrency (Processes and Threads)
    url: https://docs.oracle.com/javase/tutorial/essential/concurrency/procthread.html
defis:
  - affirmation: "Un thread est un programme séparé avec sa propre mémoire."
    reponse: faux
    explication: "C'est un fil d'exécution qui partage la mémoire du processus."
    phrase: "Partager une variable modifiable entre threads sans protection : résultats faux."
  - affirmation: "Deux threads peuvent modifier la même variable en même temps."
    reponse: vrai
    explication: "C'est ce qui crée les conflits d'accès."
    phrase: "Plusieurs fils, une seule mémoire."
---

## Définition

Un **thread** est un **fil d'exécution** : plusieurs tournent en parallèle dans la même application et **partagent la même mémoire**. `@Async` ou un pool permettent d'en utiliser sans les créer à la main.

## Analogie

Des caissiers dans un même magasin : ils partagent le même stock de marchandises.

## En Java

```java
new Thread(() -> System.out.println("en parallèle")).start();
```

## Pièges courants

- Partager une variable modifiable entre threads sans protection : résultats faux.
- Créer un thread par tâche à la main : mieux vaut un pool.

## À retenir

- Plusieurs fils, une seule mémoire.
- Préférer un pool à `new Thread`.
