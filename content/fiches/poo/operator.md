---
mot: OPERATOR
titre: "Opérateur"
niveau: 1
voir_aussi: [EXPRESSION, MODULO]
docs:
  - titre: "The Java Tutorials – Operators"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html
defis:
  - affirmation: "`%` est un opérateur."
    reponse: vrai
    explication: "Il donne le reste d'une division."
    phrase: "Un opérateur produit un résultat."
  - affirmation: "`==` compare le contenu de deux objets."
    reponse: faux
    explication: "Sur des objets, il compare les références."
    phrase: "Confondre `=` (affecter) et `==` (comparer)."
---

## Définition

Un opérateur est un **symbole qui agit sur des valeurs** : calcul (`+`), comparaison (`<`) ou logique (`&&`).

## Analogie

Les touches d'une calculatrice.

## En Java

```java
class Exemple {
  void exemple() {
    int a = 7;
    boolean grand = a > 5 && a < 10; // > et && sont des opérateurs
  }
}
```

## Pièges courants

- Confondre `=` (affecter) et `==` (comparer).
- Comparer deux chaînes avec `==` au lieu de `equals`.

## À retenir

- Un opérateur produit un résultat.
- La priorité compte : `*` avant `+`.
