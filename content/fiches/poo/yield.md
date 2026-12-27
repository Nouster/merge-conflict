---
mot: YIELD
titre: "yield"
niveau: 3
voir_aussi: [SWITCH, CASE]
docs:
  - titre: "The Java Tutorials – The switch Statement"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/switch.html
defis:
  - affirmation: "`yield` donne le résultat d'une branche en bloc."
    reponse: vrai
    explication: "C'est son rôle."
    phrase: "Dans un bloc."
  - affirmation: "`yield` quitte la méthode."
    reponse: faux
    explication: "Il termine seulement le `switch`."
    phrase: "Utiliser `return` dans un bloc de `switch` expression."
---

## Définition

`yield` **renvoie la valeur d'un bloc** de `switch` expression.

## Analogie

Rendre la copie à la fin de l'exercice.

## En Java

```java
class Exemple {
  void exemple() {
    int r = switch (1) {
      case 1 -> { int x = 2; yield x; }
      default -> 0;
    };
  }
}
```

## Pièges courants

- Utiliser `return` dans un bloc de `switch` expression.
- Écrire `yield` après une flèche suivie d'une simple expression.

## À retenir

- Dans un bloc.
- Java 14.
