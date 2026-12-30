---
mot: TERNARY
titre: "Opérateur ternaire"
niveau: 2
voir_aussi: [OPERATOR]
docs:
  - titre: "The Java Tutorials – Operators"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html
defis:
  - affirmation: "Le ternaire est une expression."
    reponse: vrai
    explication: "Il renvoie une valeur."
    phrase: "Il produit une valeur."
  - affirmation: "Il remplace toute instruction `if`."
    reponse: faux
    explication: "Il ne sert qu'à choisir une valeur."
    phrase: "Imbriquer plusieurs ternaires."
---

## Définition

L'opérateur ternaire `c ? a : b` **choisit entre deux valeurs** selon une condition.

## Analogie

Un aiguillage sur une seule ligne.

## En Java

```java
class Exemple {
  void exemple() {
    int a = 3, b = 5;
    int max = a > b ? a : b;
  }
}
```

## Pièges courants

- Imbriquer plusieurs ternaires.
- L'utiliser pour des actions au lieu de valeurs.

## À retenir

- Il produit une valeur.
- Lisible s'il reste court.
