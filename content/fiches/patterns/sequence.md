---
mot: "SEQUENCE"
titre: "Séquence"
niveau: 1
voir_aussi: ["PATTERN", "ACTOR", "GOF"]
docs:
  - titre: "OMG – Spécification UML"
    url: https://www.omg.org/spec/UML/
defis:
  - affirmation: "Un diagramme de séquence montre l'ordre des appels."
    reponse: vrai
    explication: "De haut en bas."
    phrase: "Le temps descend."
  - affirmation: "Il montre seulement l'héritage."
    reponse: faux
    explication: "C'est le diagramme de classes."
    phrase: "Y mettre toute la logique conditionnelle."
---

## Définition

Un **diagramme de séquence** montre les **appels dans l'ordre du temps** entre objets.

## Analogie

Le script d'une scène : qui parle, puis qui répond.

## En Java

```java
class Order {
    void place(Runnable pay, Runnable ship) { pay.run(); ship.run(); }   // l'ordre compte
}
```

## Pièges courants

- Y mettre toute la logique conditionnelle.
- Le confondre avec le diagramme de classes.

## À retenir

- Le temps descend.
- Les flèches sont des messages.
