---
mot: STATEMENT
titre: "Instruction (statement)"
niveau: 1
voir_aussi: [EXPRESSION, BLOCK]
docs:
  - titre: "The Java Tutorials – Expressions, Statements, and Blocks"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/expressions.html
defis:
  - affirmation: "Une affectation suivie de `;` est une instruction."
    reponse: vrai
    explication: "C'est le cas le plus courant d'instruction."
    phrase: "Une instruction fait une action."
  - affirmation: "Toute instruction produit une valeur utilisable."
    reponse: faux
    explication: "Un `if` ou une boucle sont des instructions sans valeur."
    phrase: "Confondre instruction et expression : une expression produit une valeur, une instruction fait une action."
---

## Définition

Une instruction est une **action complète** que le programme exécute. La plupart se terminent par `;`.

## Analogie

Une phrase dans une recette : « casse les œufs » est une action entière.

## En Java

```java
class Exemple {
  void exemple() {
    int total = 0;
    total = total + 5; // une instruction
    if (total > 3) total = 0;
  }
}
```

## Pièges courants

- Confondre instruction et expression : une expression produit une valeur, une instruction fait une action.
- Ajouter un `;` juste après `if (...)` : le corps du `if` devient vide.

## À retenir

- Une instruction fait une action.
- Elle finit en général par `;`.
