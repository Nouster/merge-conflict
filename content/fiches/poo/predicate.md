---
mot: PREDICATE
titre: Predicate
niveau: 3
voir_aussi: [LAMBDA, STREAM, CONSUMER]
docs:
  - titre: Oracle – Interface Predicate
    url: https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Predicate.html
defis:
  - affirmation: "Un `Predicate` renvoie la valeur qu'on lui passe, transformée."
    reponse: faux
    explication: "Il renvoie toujours un booléen : sa méthode est `test`."
    phrase: "Y mettre des effets de bord (modifier une liste) : un filtre doit seulement décider."
  - affirmation: "`and`, `or` et `negate` permettent de combiner des prédicats."
    reponse: vrai
    explication: "On compose les conditions sans réécrire la logique."
    phrase: "Se combine avec `and`, `or`, `negate`."
---

## Définition

Un **`Predicate<T>`** est une **fonction qui reçoit un élément et répond vrai ou faux**. On s'en sert pour filtrer : `filter`, `removeIf`, `anyMatch`.

## Analogie

Un videur à l'entrée : il regarde chaque personne et répond oui ou non.

## En Java

```java
import java.util.List;
import java.util.function.Predicate;

class Demo {
    void exemple() {
        Predicate<Integer> grand = n -> n > 10;
        Predicate<Integer> pair = n -> n % 2 == 0;
        boolean ok = grand.and(pair).test(12);       // vrai
        List.of(5, 12, 20).stream().filter(grand.negate()).count();
    }
}
```

## Pièges courants

- Y mettre des effets de bord (modifier une liste) : un filtre doit seulement décider.
- Confondre avec `Function`, qui renvoie une valeur quelconque.

## À retenir

- `T -> boolean`, méthode `test`.
- Se combine avec `and`, `or`, `negate`.
