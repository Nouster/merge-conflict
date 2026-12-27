---
mot: SLEEP
titre: "sleep"
niveau: 2
voir_aussi: [THREAD, JOIN]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "`sleep` met en pause le fil qui l'appelle."
    reponse: vrai
    explication: "C'est la méthode statique."
    phrase: "La pause garde les verrous."
  - affirmation: "`sleep` libère les verrous détenus."
    reponse: faux
    explication: "Il les garde."
    phrase: "S'en servir pour synchroniser deux fils."
---

## Définition

`Thread.sleep` **met le fil courant en pause** pour une durée donnée.

## Analogie

Une sieste avec un réveil.

## En Java

```java
class Pause {
  void f() throws InterruptedException { Thread.sleep(100); }
}
```

## Pièges courants

- S'en servir pour synchroniser deux fils.
- Avaler `InterruptedException`.

## À retenir

- La pause garde les verrous.
- La durée est en millisecondes.
