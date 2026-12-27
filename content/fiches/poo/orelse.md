---
mot: ORELSE
titre: "orElse"
niveau: 3
voir_aussi: [OPTIONAL]
docs:
  - titre: "The Java Tutorials – Strings"
    url: https://docs.oracle.com/javase/tutorial/java/data/strings.html
defis:
  - affirmation: "`orElse` évalue toujours son argument."
    reponse: vrai
    explication: "C'est une méthode ordinaire."
    phrase: "`orElseGet` pour calculer au besoin."
  - affirmation: "`orElse` n'évalue l'argument que si vide."
    reponse: faux
    explication: "C'est `orElseGet`."
    phrase: "Mettre un calcul coûteux dans `orElse` : il est toujours évalué."
---

## Définition

`orElse` **donne une valeur de repli** quand un `Optional` est vide.

## Analogie

Le plat du jour, ou à défaut la salade.

## En Java

```java
class Exemple {
  void exemple() {
    String s = java.util.Optional.<String>empty().orElse("inconnu");
  }
}
```

## Pièges courants

- Mettre un calcul coûteux dans `orElse` : il est toujours évalué.
- Appeler `get` sans vérifier.

## À retenir

- `orElseGet` pour calculer au besoin.
- L'argument est évalué à chaque fois.
