---
mot: CONDITION
titre: "Condition"
niveau: 3
voir_aussi: [WAIT]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Un verrou peut avoir plusieurs conditions."
    reponse: vrai
    explication: "C'est un avantage sur `wait`."
    phrase: "Plusieurs par verrou."
  - affirmation: "`Condition` s'utilise sans verrou."
    reponse: faux
    explication: "Elle appartient à un verrou."
    phrase: "Appeler `await` sans tenir le verrou."
---

## Définition

Une `Condition` est **la version explicite de `wait`** liée à un verrou.

## Analogie

Une salle d'attente dédiée à un guichet.

## En Java

```java
class Exemple {
  void exemple() {
    var l = new java.util.concurrent.locks.ReentrantLock();
    var c = l.newCondition();
  }
}
```

## Pièges courants

- Appeler `await` sans tenir le verrou.
- Oublier la boucle autour de l'attente.

## À retenir

- Plusieurs par verrou.
- `await` et `signal`.
