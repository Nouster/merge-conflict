---
mot: JOIN
titre: "join"
niveau: 2
voir_aussi: [THREAD, START]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "`join` bloque l'appelant jusqu'à la fin du fil."
    reponse: vrai
    explication: "C'est son effet."
    phrase: "Il synchronise la fin."
  - affirmation: "`join` démarre le fil."
    reponse: faux
    explication: "C'est `start` qui démarre."
    phrase: "Appeler `join` avant `start`."
---

## Définition

`join` **attend qu'un fil ait terminé** avant de continuer.

## Analogie

Attendre ses amis avant d'entrer.

## En Java

```java
class Att {
  void f() throws InterruptedException {
    Thread t = new Thread(() -> {});
    t.start(); t.join();
  }
}
```

## Pièges courants

- Appeler `join` avant `start`.
- Ignorer `InterruptedException`.

## À retenir

- Il synchronise la fin.
- Il peut être limité dans le temps.
