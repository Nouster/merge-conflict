---
mot: "ROLE"
titre: "Rôle"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Une même classe peut jouer plusieurs rôles."
    reponse: vrai
    explication: "Elle implémente plusieurs interfaces."
    phrase: "Un rôle s'exprime par une interface."
  - affirmation: "Un patron impose les noms exacts des classes."
    reponse: faux
    explication: "Il décrit des rôles."
    phrase: "Croire que la classe doit porter le nom du rôle."
---

## Définition

Dans un patron, un **rôle** est la **responsabilité qu'une classe y tient** : sujet, observateur, contexte.

## Analogie

Une pièce de théâtre : un rôle, plusieurs comédiens possibles.

## En Java

```java
interface Subject { void attach(Observer o); }   // rôle : sujet
interface Observer { void update(); }           // rôle : observateur
```

## Pièges courants

- Croire que la classe doit porter le nom du rôle.
- Confondre rôle et héritage.

## À retenir

- Un rôle s'exprime par une interface.
- Une classe peut en tenir plusieurs.
