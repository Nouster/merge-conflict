---
mot: SHIFT
titre: "Décalage de bits"
niveau: 3
voir_aussi: [BYTE, INT]
docs:
  - titre: "The Java Tutorials – Operators"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html
defis:
  - affirmation: "`1 << 3` vaut 8."
    reponse: vrai
    explication: "Chaque cran double la valeur."
    phrase: "`<<` multiplie par deux."
  - affirmation: "`1 << 32` vaut 0 en `int`."
    reponse: faux
    explication: "La distance est réduite modulo 32."
    phrase: "Confondre `>>` et `>>>`."
---

## Définition

Un décalage **déplace les bits** d'un entier : `<<` à gauche, `>>` à droite.

## Analogie

Décaler les chiffres d'un compteur.

## En Java

```java
class Exemple {
  void exemple() {
    int a = 1 << 3;    // 8
    int b = -8 >>> 28; // sans signe
  }
}
```

## Pièges courants

- Confondre `>>` et `>>>`.
- Décaler de 32 un `int` en attendant zéro.

## À retenir

- `<<` multiplie par deux.
- La distance est prise modulo 32.
