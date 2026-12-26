---
mot: LONG
titre: "Type long"
niveau: 1
voir_aussi: [INT, SHORT]
docs:
  - titre: "The Java Tutorials – Primitive Data Types"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "Un `long` dépasse largement les limites de `int`."
    reponse: vrai
    explication: "Il est deux fois plus large."
    phrase: "64 bits."
  - affirmation: "`long x = 100000 * 100000;` donne le bon résultat."
    reponse: faux
    explication: "Le produit est calculé en `int` et déborde."
    phrase: "Oublier le suffixe `L` sur un grand littéral."
---

## Définition

`long` est un **entier sur 64 bits**, pour les nombres qui dépassent `int`.

## Analogie

Un compteur avec beaucoup plus de roulettes.

## En Java

```java
class Exemple {
  void exemple() {
    long octets = 5_000_000_000L; // le L est nécessaire
  }
}
```

## Pièges courants

- Oublier le suffixe `L` sur un grand littéral.
- Multiplier deux `int` et ranger le résultat dans un `long` : le débordement a déjà eu lieu.

## À retenir

- 64 bits.
- Suffixe `L`.
