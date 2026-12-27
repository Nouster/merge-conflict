---
mot: FUNCTION
titre: "Function"
niveau: 3
voir_aussi: [LAMBDA, SUPPLIER]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "`apply` exécute la fonction."
    reponse: vrai
    explication: "C'est sa méthode."
    phrase: "Une entrée, une sortie."
  - affirmation: "`Function` ne prend aucun argument."
    reponse: faux
    explication: "Elle en prend un."
    phrase: "La confondre avec `Supplier`, sans entrée."
---

## Définition

`Function<T,R>` est **l'interface d'une transformation** d'un type T en un type R.

## Analogie

Une machine : on met une pièce, on en sort une autre.

## En Java

```java
class Exemple {
  void exemple() {
    java.util.function.Function<String, Integer> l = String::length;
    int n = l.apply("ab");
  }
}
```

## Pièges courants

- La confondre avec `Supplier`, sans entrée.
- Oublier `apply` pour l'appeler.

## À retenir

- Une entrée, une sortie.
- `andThen` compose.
