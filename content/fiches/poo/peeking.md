---
mot: PEEKING
titre: "Observer un flux (peek)"
niveau: 3
voir_aussi: [STREAM, DEBUG]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "`peek` ne change pas les éléments."
    reponse: vrai
    explication: "C'est son rôle."
    phrase: "Pour le débogage."
  - affirmation: "`peek` déclenche le flux à lui seul."
    reponse: faux
    explication: "Il faut une opération terminale."
    phrase: "Mettre une logique métier dans `peek`."
---

## Définition

Observer avec `peek`, c'est **regarder les éléments au passage** pour déboguer.

## Analogie

Jeter un œil sur la chaîne sans la toucher.

## En Java

```java
class Exemple {
  void exemple() {
    var r = java.util.stream.Stream.of(1, 2).peek(System.out::println).map(i -> i * 2).toList();
  }
}
```

## Pièges courants

- Mettre une logique métier dans `peek`.
- Attendre un affichage sans opération terminale.

## À retenir

- Pour le débogage.
- Étape intermédiaire.
