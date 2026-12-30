---
mot: FOREACH
titre: "forEach"
niveau: 2
voir_aussi: [LOOP, LIST]
docs:
  - titre: "The Java Tutorials – The for Statement"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/for.html
defis:
  - affirmation: "`forEach` reçoit une action."
    reponse: vrai
    explication: "C'est une méthode à lambda."
    phrase: "Une action par élément."
  - affirmation: "`break` arrête un `forEach`."
    reponse: faux
    explication: "`break` ne s'applique qu'aux boucles."
    phrase: "Vouloir en sortir avec `break`."
---

## Définition

`forEach` **applique une action à chaque élément** d'une collection ou d'un flux.

## Analogie

Tamponner chaque lettre du tas.

## En Java

```java
class Exemple {
  void exemple() {
    java.util.List.of("a", "b").forEach(System.out::println);
  }
}
```

## Pièges courants

- Vouloir en sortir avec `break`.
- Modifier la collection pendant le parcours.

## À retenir

- Une action par élément.
- Une boucle reste utile pour sortir tôt.
