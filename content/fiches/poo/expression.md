---
mot: EXPRESSION
titre: "Expression"
niveau: 1
voir_aussi: [STATEMENT, OPERATOR]
docs:
  - titre: "The Java Tutorials – Expressions, Statements, and Blocks"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/expressions.html
defis:
  - affirmation: "`a > b` est une expression booléenne."
    reponse: vrai
    explication: "Elle vaut `true` ou `false`."
    phrase: "Une expression vaut quelque chose."
  - affirmation: "Une expression ne produit jamais de valeur."
    reponse: faux
    explication: "C'est justement ce qui la définit."
    phrase: "Empiler des expressions illisibles sur une ligne."
---

## Définition

Une expression est **un morceau de code qui produit une valeur** : `2 + 3`, `age > 18`, `nom.length()`.

## Analogie

Une question qui a toujours une réponse.

## En Java

```java
class Exemple {
  void exemple() {
    int n = 4;
    int carre = n * n; // n * n est une expression
  }
}
```

## Pièges courants

- Empiler des expressions illisibles sur une ligne.
- Cacher une modification (`i++`) au milieu d'un calcul.

## À retenir

- Une expression vaut quelque chose.
- On peut l'imbriquer.
