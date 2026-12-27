---
mot: DOUBLE
titre: "Type double"
niveau: 1
voir_aussi: [FLOAT, INT]
docs:
  - titre: "The Java Tutorials – Primitive Data Types"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "`3.14` est de type `double` par défaut."
    reponse: vrai
    explication: "Il faut un `f` pour obtenir un `float`."
    phrase: "Nombre à virgule sur 64 bits."
  - affirmation: "`0.1 + 0.2 == 0.3` vaut `true`."
    reponse: faux
    explication: "La représentation binaire introduit un arrondi."
    phrase: "Calculer de l'argent avec `double` : préférer `BigDecimal`."
---

## Définition

`double` est le **nombre à virgule par défaut** en Java, sur 64 bits. Il est rapide mais approximatif.

## Analogie

Une règle très fine : précise, mais pas infiniment.

## En Java

```java
class Exemple {
  void exemple() {
    double total = 0.1 + 0.2; // 0.30000000000000004
    double pi = 3.14159;
  }
}
```

## Pièges courants

- Calculer de l'argent avec `double` : préférer `BigDecimal`.
- Comparer deux résultats avec `==`.

## À retenir

- Nombre à virgule sur 64 bits.
- Il arrondit : jamais pour de l'argent.
