---
mot: ASYNC
titre: "Traitement asynchrone"
niveau: 3
voir_aussi: [EXECUTOR, THREAD]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "`supplyAsync` renvoie avant que la tâche soit forcément finie."
    reponse: vrai
    explication: "C'est le principe."
    phrase: "On lance, on continue."
  - affirmation: "Une tâche asynchrone bloque toujours l'appelant."
    reponse: faux
    explication: "Il continue son travail."
    phrase: "Appeler `join` aussitôt et perdre tout l'intérêt."
---

## Définition

Asynchrone : **l'appelant continue sans attendre** la fin de la tâche.

## Analogie

Commander au comptoir et attendre son bipeur.

## En Java

```java
class Exemple {
  void exemple() {
    var f = java.util.concurrent.CompletableFuture.supplyAsync(() -> 1);
    int r = f.join();
  }
}
```

## Pièges courants

- Appeler `join` aussitôt et perdre tout l'intérêt.
- Ignorer les exceptions d'une tâche lancée.

## À retenir

- On lance, on continue.
- Le résultat vient plus tard.
