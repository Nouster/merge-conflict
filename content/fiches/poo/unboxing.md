---
mot: UNBOXING
titre: "Unboxing"
niveau: 2
voir_aussi: [INTEGER, PRIMITIVE]
docs:
  - titre: "The Java Tutorials – Variables"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html
defis:
  - affirmation: "Un `Integer` peut être affecté à un `int`."
    reponse: vrai
    explication: "Java convertit seul."
    phrase: "Automatique dans les deux sens."
  - affirmation: "L'unboxing d'un `null` donne 0."
    reponse: faux
    explication: "Une `NullPointerException` est levée."
    phrase: "Déballer une enveloppe qui vaut `null`."
---

## Définition

L'unboxing est la **conversion automatique d'un objet enveloppe en primitif**.

## Analogie

Sortir le cadeau de sa boîte.

## En Java

```java
class Exemple {
  void exemple() {
    Integer boite = 5;
    int n = boite; // unboxing
  }
}
```

## Pièges courants

- Déballer une enveloppe qui vaut `null`.
- Le faire des millions de fois dans une boucle sans y penser.

## À retenir

- Automatique dans les deux sens.
- `null` provoque une exception.
