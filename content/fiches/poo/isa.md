---
mot: ISA
titre: "Relation « est un »"
niveau: 2
voir_aussi: [EXTENDS, HASA]
docs:
  - titre: "The Java Tutorials – Inheritance"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Si la phrase « B est un A » est fausse, évite l'héritage."
    reponse: vrai
    explication: "C'est le test."
    phrase: "« est un » : héritage."
  - affirmation: "Toute réutilisation justifie l'héritage."
    reponse: faux
    explication: "La composition est alors préférable."
    phrase: "Hériter pour réutiliser alors que la phrase est fausse."
---

## Définition

La relation « est un » justifie l'héritage : **le fils doit pouvoir remplacer le parent**.

## Analogie

Un chat est un animal, une roue n'est pas une voiture.

## En Java

```java
class Animal { }
class Chat extends Animal { } // un Chat est un Animal
```

## Pièges courants

- Hériter pour réutiliser alors que la phrase est fausse.
- Ignorer le contrat du parent.

## À retenir

- « est un » : héritage.
- « a un » : composition.
