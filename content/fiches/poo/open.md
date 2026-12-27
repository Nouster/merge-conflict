---
mot: OPEN
titre: "Principe ouvert/fermé"
niveau: 3
voir_aussi: [SOLID, CLOSED]
docs:
  - titre: "The Java Tutorials – Inheritance"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Une nouvelle classe peut ajouter un comportement sans toucher l'ancienne."
    reponse: vrai
    explication: "C'est l'idée d'extension."
    phrase: "Étendre sans modifier."
  - affirmation: "Ce principe interdit de corriger un bug."
    reponse: faux
    explication: "Corriger reste nécessaire."
    phrase: "Ajouter un `if` dans une classe existante à chaque nouveau cas."
---

## Définition

Le code doit être **ouvert à l'extension et fermé à la modification** : on ajoute sans réécrire.

## Analogie

Une multiprise : on branche un appareil sans refaire l'installation.

## En Java

```java
interface Forme { double aire(); }
record Carre(double c) implements Forme { public double aire() { return c * c; } } // ajout sans retouche
```

## Pièges courants

- Ajouter un `if` dans une classe existante à chaque nouveau cas.
- Abstraire trop tôt, sans second cas réel.

## À retenir

- Étendre sans modifier.
- Le polymorphisme le permet.
