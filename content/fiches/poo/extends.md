---
mot: EXTENDS
titre: extends
niveau: 1
voir_aussi: [INHERITANCE, INTERFACE, ABSTRAITE]
docs:
  - titre: Tutoriel Java (Oracle) – Inheritance
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Une classe Java peut faire `extends` de plusieurs classes."
    reponse: faux
    explication: "Héritage d'une seule classe ; les interfaces passent par `implements`."
    phrase: "Héritage d'une seule classe."
  - affirmation: "`extends` exprime une relation « est un »."
    reponse: vrai
    explication: "Pour « a un », on préfère la composition."
    phrase: "Relation « est un »."
---

## Définition

**`extends`** déclare un **héritage** : la classe fille reprend les attributs et méthodes de sa mère. En Java, une classe n'étend **qu'une seule** classe, mais peut implémenter (`implements`) plusieurs interfaces.

## Analogie

Un enfant hérite du nom de famille d'un seul parent légal, mais peut apprendre autant de métiers qu'il veut.

## En Java

```java
abstract class Animal {
    abstract String cri();
}

interface Domestique {
    String nom();
}

class Chat extends Animal implements Domestique { // une mère, plusieurs interfaces
    String cri() { return "miaou"; }
    public String nom() { return "Félix"; }
}
```

## Pièges courants

- Hériter pour réutiliser du code alors que la relation n'est pas « est un » : préférer la composition.
- Écrire `implements` pour une classe ou `extends` pour une interface depuis une classe : erreur de compilation.

## À retenir

- Héritage d'une seule classe.
- `implements` pour les interfaces.
- Relation « est un ».
