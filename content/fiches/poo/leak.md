---
mot: LEAK
titre: "Fuite mémoire"
niveau: 3
voir_aussi: [HEAP, ROOTS]
docs:
  - titre: "The Java Tutorials – About the Java Technology"
    url: https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html
defis:
  - affirmation: "Une liste statique qui grossit peut provoquer une fuite."
    reponse: vrai
    explication: "Elle reste accessible."
    phrase: "Une référence oubliée suffit."
  - affirmation: "Java ne peut pas avoir de fuite mémoire."
    reponse: faux
    explication: "Les références retenues ne sont pas libérées."
    phrase: "Croire que le ramasse-miettes empêche toute fuite."
---

## Définition

Une fuite est **une mémoire qui reste retenue** par des références devenues inutiles.

## Analogie

Un placard qu'on remplit sans jamais vider.

## En Java

```java
class Cache {
  static final java.util.List<byte[]> TOUT = new java.util.ArrayList<>(); // grossit sans fin
}
```

## Pièges courants

- Croire que le ramasse-miettes empêche toute fuite.
- Ne jamais retirer un écouteur enregistré.

## À retenir

- Une référence oubliée suffit.
- Un « heap dump » aide.
