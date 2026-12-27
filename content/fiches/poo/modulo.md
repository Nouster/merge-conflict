---
mot: MODULO
titre: "Modulo"
niveau: 1
voir_aussi: [OPERATOR, INT]
docs:
  - titre: "The Java Tutorials – Operators"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html
defis:
  - affirmation: "`10 % 5` vaut 0."
    reponse: vrai
    explication: "La division tombe juste."
    phrase: "`%` = reste."
  - affirmation: "`-7 % 3` vaut 2 en Java."
    reponse: faux
    explication: "Il vaut -1 : le signe suit le nombre de gauche."
    phrase: "Croire que le résultat est toujours positif."
---

## Définition

L'opérateur `%` donne **le reste d'une division**.

## Analogie

Des œufs rangés par six : le modulo dit combien restent hors des boîtes.

## En Java

```java
class Exemple {
  void exemple() {
    int reste = 17 % 5; // 2
    boolean pair = reste % 2 == 0;
  }
}
```

## Pièges courants

- Croire que le résultat est toujours positif.
- Faire `n % 0` avec des entiers : une exception est levée.

## À retenir

- `%` = reste.
- Pratique pour la parité et les cycles.
