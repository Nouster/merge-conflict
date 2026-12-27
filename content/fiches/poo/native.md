---
mot: NATIVE
titre: "native"
niveau: 3
voir_aussi: [JVM]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Une méthode `native` n'a pas de corps."
    reponse: vrai
    explication: "Le corps est ailleurs."
    phrase: "Sans corps Java."
  - affirmation: "`native` compile la méthode en bytecode."
    reponse: faux
    explication: "Elle est écrite en C ou C++."
    phrase: "Croire que la portabilité reste acquise."
---

## Définition

`native` signale **une méthode codée hors de Java**, liée par JNI.

## Analogie

Un renvoi vers un mode d'emploi dans une autre langue.

## En Java

```java
class Horloge { native long lire(); }
```

## Pièges courants

- Croire que la portabilité reste acquise.
- Oublier de charger la bibliothèque.

## À retenir

- Sans corps Java.
- `System.loadLibrary` la charge.
