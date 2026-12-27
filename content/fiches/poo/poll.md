---
mot: POLL
titre: "poll"
niveau: 3
voir_aussi: [QUEUE, PEEK]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "`poll` renvoie `null` sur une file vide."
    reponse: vrai
    explication: "C'est sa différence avec `remove`."
    phrase: "`null` si vide."
  - affirmation: "`poll` laisse l'élément en place."
    reponse: faux
    explication: "Il le retire."
    phrase: "Déballer le `null` en `int`."
---

## Définition

`poll` **retire et renvoie la tête** d'une file, ou `null` si elle est vide.

## Analogie

Prendre le prochain ticket, s'il en reste.

## En Java

```java
class Exemple {
  void exemple() {
    var f = new java.util.ArrayDeque<Integer>();
    Integer v = f.poll(); // null
  }
}
```

## Pièges courants

- Déballer le `null` en `int`.
- Confondre avec `peek`.

## À retenir

- `null` si vide.
- `remove` lève une exception.
