---
mot: CAPACITY
titre: "Capacité"
niveau: 3
voir_aussi: [SIZE]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "Une liste créée avec une capacité 100 est vide."
    reponse: vrai
    explication: "`size` vaut 0."
    phrase: "La taille compte les éléments."
  - affirmation: "`new ArrayList<>(100)` contient 100 éléments."
    reponse: faux
    explication: "Elle ne contient rien."
    phrase: "Confondre capacité et taille."
---

## Définition

La capacité est **la place réservée** à l'avance, distincte du nombre d'éléments.

## Analogie

Le nombre de sièges d'un bus, et non de passagers.

## En Java

```java
class Exemple {
  void exemple() {
    var l = new java.util.ArrayList<String>(100); // capacité 100, taille 0
  }
}
```

## Pièges courants

- Confondre capacité et taille.
- Ignorer le coût d'agrandissements répétés.

## À retenir

- La taille compte les éléments.
- La capacité réserve.
