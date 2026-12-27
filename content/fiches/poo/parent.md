---
mot: PARENT
titre: "Classe parente"
niveau: 1
voir_aussi: [CHILD, SUPERCLASS, SUPER]
docs:
  - titre: "The Java Tutorials – Inheritance"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Une classe Java n'a qu'une classe parente directe."
    reponse: vrai
    explication: "C'est l'héritage simple."
    phrase: "Un seul parent direct."
  - affirmation: "La classe enfant accède aux champs `private` du parent."
    reponse: faux
    explication: "`private` reste limité à la classe qui le déclare."
    phrase: "Croire qu'une classe Java peut avoir deux classes parentes."
---

## Définition

La classe parente est **celle dont une classe hérite directement**. On y accède avec `super`.

## Analogie

Un parent qui transmet son savoir-faire à son enfant.

## En Java

```java
class Animal { void dormir() { } }
class Chien extends Animal { } // Animal est le parent
```

## Pièges courants

- Croire qu'une classe Java peut avoir deux classes parentes.
- Accéder avec `super` à un membre `private` du parent.

## À retenir

- Un seul parent direct.
- `Object` est l'ancêtre commun.
