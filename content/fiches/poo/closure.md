---
mot: CLOSURE
titre: "Fermeture (closure)"
niveau: 3
voir_aussi: [LAMBDA]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "Une lambda peut capturer une variable locale effectivement finale."
    reponse: vrai
    explication: "C'est la fermeture."
    phrase: "Capture en lecture."
  - affirmation: "Elle peut réaffecter la variable capturée."
    reponse: faux
    explication: "Le compilateur le refuse."
    phrase: "Modifier ensuite la variable capturée."
---

## Définition

Une fermeture est **une fonction qui retient des variables de son contexte**.

## Analogie

Un sac à dos que la fonction emporte.

## En Java

```java
class Exemple {
  void exemple() {
    int seuil = 10;
    java.util.function.Predicate<Integer> p = x -> x > seuil;
  }
}
```

## Pièges courants

- Modifier ensuite la variable capturée.
- Capturer un gros objet sans le vouloir.

## À retenir

- Capture en lecture.
- Variables effectivement finales.
