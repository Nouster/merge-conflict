---
mot: PEEK
titre: "Consulter (peek)"
niveau: 2
voir_aussi: [QUEUE, POP]
docs:
  - titre: "The Java Tutorials – The List Interface"
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html
defis:
  - affirmation: "`peek` laisse la structure inchangée."
    reponse: vrai
    explication: "C'est une simple lecture."
    phrase: "Lecture sans retrait."
  - affirmation: "`peek` lève une exception sur une file vide."
    reponse: faux
    explication: "Il renvoie `null`."
    phrase: "Croire que `peek` retire l'élément."
---

## Définition

`peek` **regarde l'élément en tête** sans le retirer.

## Analogie

Jeter un œil à la première carte sans la prendre.

## En Java

```java
class Exemple {
  void exemple() {
    var f = new java.util.ArrayDeque<String>();
    f.add("a");
    String tete = f.peek(); // "a", toujours là
  }
}
```

## Pièges courants

- Croire que `peek` retire l'élément.
- Oublier qu'il peut renvoyer `null`.

## À retenir

- Lecture sans retrait.
- `null` si c'est vide.
