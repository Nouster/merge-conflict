---
mot: LIVELOCK
titre: "Livelock"
niveau: 3
voir_aussi: [THREAD]
docs:
  - titre: "The Java Tutorials – Defining Methods"
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "Dans un livelock, les fils consomment du temps processeur sans progresser."
    reponse: vrai
    explication: "Ils restent actifs."
    phrase: "Les fils tournent sans progresser."
  - affirmation: "Dans un livelock, tous les fils sont endormis sur un verrou."
    reponse: faux
    explication: "C'est l'interblocage qui les fige."
    phrase: "Le confondre avec un interblocage, où les fils sont bloqués."
---

## Définition

Un « livelock » : des fils **restent actifs sans jamais avancer**, chacun réagissant à l'autre.

## Analogie

Deux personnes dans un couloir qui s'écartent sans fin du même côté.

## En Java

```java
class Exemple {
  void exemple() {
    boolean autreVeutPasser = true;
    while (autreVeutPasser) {
      Thread.yield(); // je cède... l'autre aussi
      autreVeutPasser = false;
    }
  }
}
```

## Pièges courants

- Le confondre avec un interblocage, où les fils sont bloqués.
- Réessayer aussitôt et toujours au même rythme.

## À retenir

- Les fils tournent sans progresser.
- Un délai aléatoire avant de réessayer aide à en sortir.
