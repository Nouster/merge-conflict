---
mot: SURCHARGE
titre: Surcharge
niveau: 2
voir_aussi: [REDEFINITION, METHODE, CONSTRUCTEUR]
docs:
  - titre: The Java Tutorials – Defining Methods (Overloading Methods)
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html
defis:
  - affirmation: "La surcharge est choisie à la compilation."
    reponse: vrai
    explication: "Contrairement à la redéfinition, choisie à l'exécution."
    phrase: "Choisie à la compilation."
  - affirmation: "`int f()` et `double f()` peuvent coexister dans la même classe."
    reponse: faux
    explication: "Changer seulement le type de retour ne suffit pas."
    phrase: "Changer seulement le type de retour ne suffit pas : `int f()` et `double f()` ne compilent pas ensemble."
---

## Définition

La surcharge (*overloading*) consiste à définir **plusieurs méthodes de même nom dans la même classe, avec des paramètres différents** (nombre ou types). Le compilateur choisit laquelle appeler **à la compilation**, d'après les arguments. Les constructeurs se surchargent aussi.

## Analogie

Le verbe « ouvrir » : on ouvre une porte, une bouteille, un compte. Même mot, action adaptée à ce qu'on lui donne.

## En Java

```java
class Calculatrice {
    int additionner(int a, int b) {
        return a + b;
    }

    double additionner(double a, double b) {
        return a + b;
    }

    int additionner(int a, int b, int c) {
        return a + b + c;
    }
}

// additionner(1, 2)       → version int
// additionner(1.5, 2.0)   → version double
// additionner(1, 2, 3)    → version à trois paramètres
```

## Pièges courants

- Changer seulement le type de retour ne suffit pas : `int f()` et `double f()` ne compilent pas ensemble.
- Ne pas confondre avec la **redéfinition** (même signature, dans une classe fille).
- Les surcharges avec `null` ou des types proches (`long`/`Integer`) peuvent rendre l'appel ambigu.

## À retenir

- Même nom, **paramètres différents**, même classe.
- Choisie à la compilation.
- Java et C# la permettent ; PHP et Python non (une seule méthode par nom).
