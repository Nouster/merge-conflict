---
mot: ITEM
titre: "Élément"
niveau: 2
voir_aussi: [LIST, ARRAY]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "`for-each` donne chaque élément à son tour."
    reponse: vrai
    explication: "C'est son principe."
    phrase: "Un terme générique."
  - affirmation: "Une liste n'accepte qu'un élément de chaque valeur."
    reponse: faux
    explication: "Les doublons sont permis."
    phrase: "Nommer tout `item` au point de ne plus savoir quoi."
---

## Définition

Un « item » est un **élément d'une collection**, quel qu'il soit.

## Analogie

Un article dans un chariot.

## En Java

```java
class Exemple {
  void exemple() {
    for (String item : java.util.List.of("pain", "lait")) System.out.println(item);
  }
}
```

## Pièges courants

- Nommer tout `item` au point de ne plus savoir quoi.
- Supposer un élément non `null`.

## À retenir

- Un terme générique.
- Un nom métier est plus clair.
