---
mot: START
titre: "start"
niveau: 2
voir_aussi: [THREAD, RUN]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "`start` exécute `run` dans un nouveau fil."
    reponse: vrai
    explication: "C'est son rôle."
    phrase: "`start` crée le fil."
  - affirmation: "`run` seul crée aussi un fil."
    reponse: faux
    explication: "Il s'exécute dans le fil courant."
    phrase: "Appeler `run` à la place de `start`."
---

## Définition

`start` **lance un nouveau fil**, qui exécute alors `run`.

## Analogie

Le coup de sifflet du départ.

## En Java

```java
class Exemple {
  void exemple() {
    Thread t = new Thread(() -> {});
    t.start();
  }
}
```

## Pièges courants

- Appeler `run` à la place de `start`.
- Démarrer deux fois le même fil.

## À retenir

- `start` crée le fil.
- `run` contient le travail.
