---
mot: POP
titre: "Dépiler (pop)"
niveau: 2
voir_aussi: [STACK, PEEK]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "`pop` rend le dernier élément empilé."
    reponse: vrai
    explication: "C'est la règle d'une pile."
    phrase: "Dernier entré, premier sorti."
  - affirmation: "`pop` laisse l'élément en place."
    reponse: faux
    explication: "Il le retire."
    phrase: "Dépiler sans vérifier que la pile n'est pas vide."
---

## Définition

`pop` **retire et renvoie l'élément au sommet** d'une pile.

## Analogie

Prendre l'assiette du dessus.

## En Java

```java
class Exemple {
  void exemple() {
    var p = new java.util.ArrayDeque<Integer>();
    p.push(1); p.push(2);
    int sommet = p.pop(); // 2
  }
}
```

## Pièges courants

- Dépiler sans vérifier que la pile n'est pas vide.
- Utiliser l'ancienne classe `Stack` par réflexe.

## À retenir

- Dernier entré, premier sorti.
- `peek` regarde sans retirer.
