---
mot: "CALLABLE"
titre: "Callable"
niveau: 2
voir_aussi: ["ORIGIN", "ACCEPT", "PREDICATE"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Un `ExecutorService` renvoie un `Future` pour un `Callable`."
    reponse: vrai
    explication: "Pour le résultat."
    phrase: "Résultat."
  - affirmation: "`Runnable` renvoie une valeur."
    reponse: faux
    explication: "Non."
    phrase: "La confondre avec `Runnable`."
---

## Définition

`Callable` est une **tâche qui renvoie une valeur** et peut lever une exception.

## Analogie

Une course dont on attend le colis.

## En Java

```java
class Task {
    java.util.concurrent.Callable<Integer> answer = () -> 42;   // renvoie une valeur
}
```

## Pièges courants

- La confondre avec `Runnable`.
- Ignorer le `Future` renvoyé.

## À retenir

- Résultat.
- Exception permise.
