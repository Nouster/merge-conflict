---
mot: FLOAT
titre: "Type float"
niveau: 1
voir_aussi: [DOUBLE]
docs:
  - titre: "The Java Tutorials – Primitive Data Types"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "Un littéral à virgule est un `double` par défaut."
    reponse: vrai
    explication: "D'où le `f`."
    phrase: "32 bits."
  - affirmation: "`float` est plus précis que `double`."
    reponse: faux
    explication: "Il a deux fois moins de bits."
    phrase: "Écrire `float x = 1.5;` sans le `f`."
---

## Définition

`float` est un **nombre à virgule sur 32 bits**, moins précis que `double`.

## Analogie

Une règle graduée plus grossièrement.

## En Java

```java
class Exemple {
  void exemple() {
    float prix = 9.99f; // le f est obligatoire
  }
}
```

## Pièges courants

- Écrire `float x = 1.5;` sans le `f`.
- L'utiliser pour des montants d'argent.

## À retenir

- 32 bits.
- Suffixe `f`.
