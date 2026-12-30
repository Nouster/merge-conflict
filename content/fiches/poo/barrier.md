---
mot: BARRIER
titre: "Barrière"
niveau: 3
voir_aussi: [LATCH, THREAD]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "`CyclicBarrier` peut resservir."
    reponse: vrai
    explication: "C'est l'idée de « cyclic »."
    phrase: "Elle se réutilise."
  - affirmation: "Une barrière se libère dès le premier fil."
    reponse: faux
    explication: "Elle attend tous les participants."
    phrase: "Prévoir plus de participants qu'il n'y a de fils."
---

## Définition

Une barrière fait **attendre plusieurs fils jusqu'à ce que tous soient arrivés**.

## Analogie

Un départ de randonnée : on attend le dernier.

## En Java

```java
class Exemple {
  void exemple() {
    var b = new java.util.concurrent.CyclicBarrier(2);
  }
}
```

## Pièges courants

- Prévoir plus de participants qu'il n'y a de fils.
- La confondre avec un verrou à décompte.

## À retenir

- Elle se réutilise.
- Tous se débloquent ensemble.
