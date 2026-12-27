---
mot: QUEUE
titre: "File (Queue)"
niveau: 2
voir_aussi: [PEEK]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "`poll` renvoie `null` sur une file vide."
    reponse: vrai
    explication: "C'est sa variante douce."
    phrase: "FIFO."
  - affirmation: "Une file sert le dernier arrivé."
    reponse: faux
    explication: "C'est une pile qui fait cela."
    phrase: "Utiliser `remove` sur une file vide sans le vouloir."
---

## Définition

Une file rend les éléments **dans l'ordre d'arrivée** : premier entré, premier sorti.

## Analogie

La caisse d'un magasin.

## En Java

```java
class Exemple {
  void exemple() {
    java.util.Queue<String> f = new java.util.ArrayDeque<>();
    f.offer("a"); f.offer("b");
    String s = f.poll(); // "a"
  }
}
```

## Pièges courants

- Utiliser `remove` sur une file vide sans le vouloir.
- Choisir `LinkedList` par réflexe.

## À retenir

- FIFO.
- `offer` et `poll` pour éviter les exceptions.
