---
mot: OPERANDE
titre: Opérande
niveau: 3
voir_aussi: [INTERPRETE, REGLE, NOEUD]
docs:
  - titre: Wikipédia – Opérande
    url: https://fr.wikipedia.org/wiki/Op%C3%A9rande
defis:
  - affirmation: "Un opérande est toujours un nombre."
    reponse: faux
    explication: "Ce peut être une sous-expression, comme `(2 + 3)`."
    phrase: "Un opérande peut être une sous-expression."
  - affirmation: "Dans `2 + 3`, le `+` est l'opérateur, `2` et `3` sont les opérandes."
    reponse: vrai
    explication: "Les valeurs sur lesquelles il agit."
    phrase: "Dans `2 + 3`, `2` et `3` sont les opérandes."
---

## Définition

Un **opérande** est une **valeur sur laquelle agit un opérateur** : dans `2 + 3`, ce sont `2` et `3`. Dans l'arbre d'un Interprète, les opérandes sont les **enfants** du nœud opérateur ; ce peuvent être des nombres ou des sous-expressions.

## Analogie

Dans « mélanger la farine et les œufs », mélanger est l'opération, la farine et les œufs sont les opérandes.

## En Java

```java
interface Expr { int eval(); }
record Nombre(int n) implements Expr { public int eval() { return n; } }

record Moins(Expr gauche, Expr droite) implements Expr {   // deux opérandes
    public int eval() { return gauche.eval() - droite.eval(); }
}
// 10 - (4 - 1) : l'opérande droit est lui-même une expression
// new Moins(new Nombre(10), new Moins(new Nombre(4), new Nombre(1))).eval() == 7
```

## Pièges courants

- Inverser les opérandes d'une soustraction ou d'une division.
- Croire qu'un opérande est toujours un nombre.

## À retenir

- Dans `2 + 3`, `2` et `3` sont les opérandes.
- Un opérande peut être une sous-expression.
