---
mot: UNARY
titre: "UnaryOperator"
niveau: 3
voir_aussi: [FUNCTION]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "`UnaryOperator<T>` est une `Function<T,T>`."
    reponse: vrai
    explication: "C'est sa déclaration."
    phrase: "Même type des deux côtés."
  - affirmation: "Il prend deux arguments."
    reponse: faux
    explication: "Il n'en prend qu'un."
    phrase: "L'utiliser quand les types diffèrent."
---

## Définition

`UnaryOperator<T>` est une **fonction dont l'entrée et la sortie ont le même type**.

## Analogie

Une moulinette qui rend la même matière, transformée.

## En Java

```java
class Exemple {
  void exemple() {
    java.util.function.UnaryOperator<String> u = String::toUpperCase;
    String s = u.apply("a");
  }
}
```

## Pièges courants

- L'utiliser quand les types diffèrent.
- Confondre avec l'opérateur `-` unaire.

## À retenir

- Même type des deux côtés.
- Il étend `Function`.
