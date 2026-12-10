---
mot: SOLUTION
titre: Solution (d'un patron)
niveau: 1
voir_aussi: [PATRON, PROBLEME, CONSEQUENCE]
docs:
  - titre: Refactoring.Guru – Qu'est-ce qu'un patron de conception ?
    url: https://refactoring.guru/fr/design-patterns/what-is-pattern
defis:
  - affirmation: "La solution d'un patron est un code à copier tel quel."
    reponse: faux
    explication: "C'est un plan de classes et de rôles, à adapter."
    phrase: "La solution est un plan de rôles, à adapter."
  - affirmation: "Une même solution s'écrit différemment selon le langage."
    reponse: vrai
    explication: "En Java moderne, une lambda remplace parfois une classe."
    phrase: "Une même solution s'écrit différemment selon le langage."
---

## Définition

La **solution** d'un patron décrit les **classes**, leurs **rôles** et leurs **liens**, de façon générale. Ce n'est pas un code à copier : c'est un **plan** qu'on adapte à son projet et à son langage.

## Analogie

Un patron de couture : il donne la forme, on l'ajuste à la taille de chacun.

## En Java

```java
import java.util.function.DoubleUnaryOperator;

// La solution « Stratégie » : un rôle « calcul » interchangeable.
// En Java moderne, une interface fonctionnelle et des lambdas suffisent.
class Tarifs {
    static final DoubleUnaryOperator STANDARD = poids -> 5;
    static final DoubleUnaryOperator EXPRESS = poids -> 5 + poids * 2;
}
```

## Pièges courants

- Recopier le diagramme du livre à la lettre, avec tous ses rôles, même ceux qui ne servent pas.
- Croire qu'il n'existe qu'une seule façon correcte d'écrire un patron.

## À retenir

- La solution est un plan de rôles, à adapter.
- Une même solution s'écrit différemment selon le langage.
