---
mot: "INT"
titre: "int"
niveau: 1
voir_aussi: ["TYPE", "VARIABLE", "BOOLEEN"]
docs:
  - titre: The Java Tutorials – Types de données primitifs
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html
defis:
  - affirmation: "`7 / 2` vaut 3,5 avec des `int`."
    reponse: faux
    explication: "Avec des `int`, la division est entière : le résultat est 3."
    phrase: "Attendre 3,5 de `7 / 2` : entre deux entiers, la division est entière et vaut 3."
  - affirmation: "Au-delà de 2 147 483 647, un `int` repart en négatif."
    reponse: vrai
    explication: "C'est le dépassement, sans aucune erreur."
    phrase: "Oublier le dépassement : au-delà de 2 147 483 647, le résultat devient négatif sans aucune erreur."
---

## Définition

`int` est le type **primitif** des **nombres entiers** sur 32 bits, d'environ -2,1 milliards à +2,1 milliards. C'est le choix par défaut pour compter.

## Analogie

Un compteur kilométrique à nombre de chiffres fixé : arrivé au maximum, il repart de zéro.

## En Java

```java
class Demo {
    void exemple() {
        int a = 7 / 2;                    // 3 : la partie décimale est coupée
        int max = Integer.MAX_VALUE;      // 2147483647
        int apres = max + 1;              // -2147483648 : dépassement
    }
}
```

## Pièges courants

- Attendre 3,5 de `7 / 2` : entre deux entiers, la division est entière et vaut 3.
- Oublier le dépassement : au-delà de 2 147 483 647, le résultat devient négatif sans aucune erreur.

## À retenir

- Entier sur 32 bits.
- `double` pour les décimales.
