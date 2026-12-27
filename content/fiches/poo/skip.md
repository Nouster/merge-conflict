---
mot: SKIP
titre: "skip"
niveau: 2
voir_aussi: [STREAM, LIMIT]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "`skip` trop grand donne un flux vide."
    reponse: vrai
    explication: "Aucune exception."
    phrase: "Il saute, `limit` coupe."
  - affirmation: "`skip` supprime des éléments de la source."
    reponse: faux
    explication: "La source est intacte."
    phrase: "L'utiliser pour paginer de gros volumes sans index."
---

## Définition

`skip` **ignore les n premiers éléments** d'un flux.

## Analogie

Sauter les deux premières pistes d'un album.

## En Java

```java
class Exemple {
  void exemple() {
    var r = java.util.stream.Stream.of(1, 2, 3).skip(1).toList(); // [2, 3]
  }
}
```

## Pièges courants

- L'utiliser pour paginer de gros volumes sans index.
- Confondre avec `limit`.

## À retenir

- Il saute, `limit` coupe.
- Sans dépasser, le flux est vide.
