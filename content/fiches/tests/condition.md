---
mot: CONDITION
titre: Condition (couverture)
niveau: 2
voir_aussi: [DECISION, PARTIELLE]
docs:
  - titre: Wikipédia – Couverture de code
    url: https://fr.wikipedia.org/wiki/Couverture_de_code
defis:
  - affirmation: "Dans `if (a && b)`, tester la décision vraie et fausse suffit à tester `a` et `b`."
    reponse: faux
    explication: "`b` peut n'avoir jamais été évaluée."
    phrase: "Chaque condition doit être vraie et fausse au moins une fois."
  - affirmation: "Avec `&&`, si `a` est faux, `b` n'est pas évaluée."
    reponse: vrai
    explication: "C'est l'évaluation paresseuse."
    phrase: "Avec `&&`, si la première condition est fausse, la seconde n'est pas évaluée."
---

## Définition

Une **condition** est une expression booléenne **élémentaire** dans une décision : dans `if (a && b)`, il y en a deux. La couverture de conditions demande que **chacune** soit vraie et fausse au moins une fois.

## Analogie

Un code d'accès à deux chiffres : il faut tester chaque chiffre, pas seulement « porte ouverte ou fermée ».

## En Java

```java
class Acces {
    static boolean autorise(boolean majeur, boolean inscrit) {
        // deux conditions : avec &&, si majeur est faux, inscrit n'est même pas évaluée
        return majeur && inscrit;
    }
}
```

## Pièges courants

- Couvrir la décision sans couvrir chaque condition : une condition peut n'avoir jamais été évaluée.
- Oublier l'évaluation paresseuse de `&&` et `||`.

## À retenir

- Chaque condition doit être vraie et fausse au moins une fois.
- Avec `&&`, si la première condition est fausse, la seconde n'est pas évaluée.
