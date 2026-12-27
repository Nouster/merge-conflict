---
mot: SUBMIT
titre: "submit"
niveau: 3
voir_aussi: [EXECUTOR]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "`submit` renvoie un `Future`."
    reponse: vrai
    explication: "C'est la différence avec `execute`."
    phrase: "Il renvoie un `Future`."
  - affirmation: "Une exception d'une tâche soumise s'affiche seule."
    reponse: faux
    explication: "Elle reste dans le `Future`."
    phrase: "Ne jamais lire le `Future` et manquer une exception."
---

## Définition

`submit` **confie une tâche à un pool** et renvoie un `Future` pour le résultat.

## Analogie

Déposer un dossier et garder le reçu.

## En Java

```java
class Exemple {
  void exemple() {
    var p = java.util.concurrent.Executors.newFixedThreadPool(2);
    var f = p.submit(() -> 42);
    p.shutdown();
  }
}
```

## Pièges courants

- Ne jamais lire le `Future` et manquer une exception.
- Oublier d'arrêter le pool.

## À retenir

- Il renvoie un `Future`.
- `get` livre le résultat ou l'erreur.
