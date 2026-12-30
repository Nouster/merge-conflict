---
mot: SHORT
titre: "Type short"
niveau: 1
voir_aussi: [INT, BYTE, LONG]
docs:
  - titre: "The Java Tutorials – Primitive Data Types"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "Un `short` tient sur 16 bits."
    reponse: vrai
    explication: "C'est plus petit que `int` (32 bits)."
    phrase: "16 bits, entre `byte` et `int`."
  - affirmation: "La somme de deux `short` est un `short`."
    reponse: faux
    explication: "Java promeut les petits entiers en `int` avant de calculer."
    phrase: "Croire qu'une addition de deux `short` donne un `short` : elle donne un `int`."
---

## Définition

Un `short` est un **entier signé sur 16 bits**, de -32 768 à 32 767. Il sert surtout à économiser la mémoire dans de grands tableaux.

## Analogie

Un petit compteur à cinq roulettes : passé le maximum, il repart à l'autre bout.

## En Java

```java
class Exemple {
  void exemple() {
    short annee = 2024;
    int suivante = annee + 1; // le calcul se fait en int
  }
}
```

## Pièges courants

- Croire qu'une addition de deux `short` donne un `short` : elle donne un `int`.
- L'utiliser par défaut : `int` convient presque toujours.

## À retenir

- 16 bits, entre `byte` et `int`.
- Les calculs sur lui sont promus en `int`.
