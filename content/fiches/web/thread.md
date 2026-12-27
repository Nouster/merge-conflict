---
mot: THREAD
titre: "Thread"
niveau: 2
voir_aussi: [JETTY, NETTY]
docs:
  - titre: "MDN – Glossaire Thread"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Thread
defis:
  - affirmation: "Appeler run() crée un nouveau thread, comme start()."
    reponse: faux
    explication: "run() exécute le code dans le thread courant ; seul start() lance un nouveau fil."
    phrase: "Appeler run() au lieu de start() exécute le code dans le thread courant, sans nouveau fil."
  - affirmation: "Un thread qui bloque sur un appel réseau occupe une place dans le pool."
    reponse: vrai
    explication: "Pendant l'attente, le thread reste occupé et n'est pas disponible pour une autre tâche."
    phrase: "Un thread qui bloque sur un appel réseau occupe une place dans le pool."
---

## Définition

Un **thread** est un fil d'exécution d'un programme ; plusieurs threads d'un même processus partagent la mémoire, ce qui impose de la synchronisation.

## Analogie

Plusieurs cuisiniers dans la même cuisine : ils partagent le même frigo, il faut se coordonner.

## En pratique

```text
Thread fil = new Thread(() -> System.out.println("Bonjour"));
fil.start();
fil.join();
```

## Pièges courants

- Appeler run() au lieu de start() exécute le code dans le thread courant, sans nouveau fil.
- Un thread qui bloque sur un appel réseau occupe une place dans le pool.

## À retenir

- Thread = fil d'exécution, mémoire partagée.
- start() lance le fil ; run() ne fait qu'exécuter le code.
