---
mot: LIMIT
titre: "Limiter un flux"
niveau: 2
voir_aussi: [STREAM, SKIP]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "`limit` rend fini un flux infini."
    reponse: vrai
    explication: "Il s'arrête au n-ième."
    phrase: "Il coupe le flux."
  - affirmation: "`limit` retire des éléments de la source."
    reponse: faux
    explication: "Il agit sur le flux seulement."
    phrase: "Oublier `limit` sur un flux infini."
---

## Définition

`limit` **ne garde que les n premiers éléments** d'un flux.

## Analogie

Servir seulement les cinq premiers de la file.

## En Java

```java
class Exemple {
  void exemple() {
    var cinq = java.util.stream.Stream.iterate(1, n -> n + 1).limit(5).toList();
  }
}
```

## Pièges courants

- Oublier `limit` sur un flux infini.
- Trier un flux infini avant de le limiter.

## À retenir

- Il coupe le flux.
- Il se combine avec `skip`.
