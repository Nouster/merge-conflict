---
mot: ERROR
titre: "Error"
niveau: 1
voir_aussi: [EXCEPTION, THROW]
docs:
  - titre: "The Java Tutorials – What Is an Exception?"
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/definition.html
defis:
  - affirmation: "`StackOverflowError` est une `Error`."
    reponse: vrai
    explication: "Elle vient souvent d'une récursion sans fin."
    phrase: "`Error` signale un problème grave."
  - affirmation: "`Error` hérite de `Exception`."
    reponse: faux
    explication: "Elles sont deux branches de `Throwable`."
    phrase: "Attraper `Error` avec `catch` pour « continuer quand même »."
---

## Définition

`Error` représente un **problème grave** de la machine virtuelle, que le programme n'est pas censé attraper.

## Analogie

Une coupure de courant dans un atelier : on n'attend pas de l'ouvrier qu'il la répare.

## En Java

```java
class Recursion {
  void sansFin() { sansFin(); } // finit en StackOverflowError
}
```

## Pièges courants

- Attraper `Error` avec `catch` pour « continuer quand même ».
- Croire qu'une `Error` est une sorte d'`Exception` : les deux descendent de `Throwable`.

## À retenir

- `Error` signale un problème grave.
- On corrige la cause, on ne l'attrape pas.
