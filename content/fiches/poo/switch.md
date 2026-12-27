---
mot: SWITCH
titre: "Instruction switch"
niveau: 1
voir_aussi: [CASE]
docs:
  - titre: "The Java Tutorials – The switch Statement"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/switch.html
defis:
  - affirmation: "Un `switch` compare une valeur à des cas."
    reponse: vrai
    explication: "`default` couvre le reste."
    phrase: "Plusieurs cas, un seul choisi."
  - affirmation: "Un `switch` n'accepte que des `int`."
    reponse: faux
    explication: "Il accepte aussi `String` et les enums."
    phrase: "Oublier `break` avec la forme `case x:`."
---

## Définition

`switch` **choisit un chemin selon la valeur** d'une expression, parmi plusieurs `case`.

## Analogie

Un standard téléphonique : « tapez 1, tapez 2 ».

## En Java

```java
class Exemple {
  void exemple() {
    int choix = 2;
    switch (choix) {
      case 1 -> System.out.println("un");
      case 2 -> System.out.println("deux");
      default -> System.out.println("autre");
    }
  }
}
```

## Pièges courants

- Oublier `break` avec la forme `case x:`.
- Enchaîner de longs `if` pour comparer une même valeur.

## À retenir

- Plusieurs cas, un seul choisi.
- Depuis Java 14, il peut renvoyer une valeur.
