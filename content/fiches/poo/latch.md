---
mot: LATCH
titre: "CountDownLatch"
niveau: 3
voir_aussi: [BARRIER]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Un `CountDownLatch` sert une seule fois."
    reponse: vrai
    explication: "Il n'a pas de remise à zéro."
    phrase: "Il ne se réarme pas."
  - affirmation: "Un latch se réinitialise."
    reponse: faux
    explication: "C'est la barrière cyclique."
    phrase: "Vouloir le réutiliser."
---

## Définition

Un « latch » **bloque des fils jusqu'à ce qu'un compteur atteigne zéro**.

## Analogie

Une porte qui s'ouvre après trois clés.

## En Java

```java
class Exemple {
  void exemple() {
    var l = new java.util.concurrent.CountDownLatch(1);
    l.countDown();
  }
}
```

## Pièges courants

- Vouloir le réutiliser.
- Oublier `countDown` en cas d'exception.

## À retenir

- Il ne se réarme pas.
- `await` attend le zéro.
