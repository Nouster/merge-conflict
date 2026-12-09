---
mot: VARARGS
titre: Varargs
niveau: 2
voir_aussi: [PARAMETRE, TABLEAU, SURCHARGE, SIGNATURE]
docs:
  - titre: The Java Tutorials – Nombre d'arguments variable
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html
defis:
  - affirmation: "Un paramètre varargs peut se placer n'importe où dans la signature."
    reponse: faux
    explication: "Il doit être le dernier, et il ne peut y en avoir qu'un."
    phrase: "Surcharger avec un varargs et un tableau : ambiguïté."
  - affirmation: "Dans la méthode, un paramètre varargs se comporte comme un tableau."
    reponse: vrai
    explication: "`int... n` donne un `int[]`."
    phrase: "Dernier paramètre, un seul."
---

## Définition

Les **varargs** (`type... nom`) permettent à une méthode de recevoir un **nombre variable d'arguments** du même type. À l'intérieur, ils forment un **tableau**.

## Analogie

Une caisse où l'on peut poser autant d'articles qu'on veut sur le tapis.

## En Java

```java
class Demo {
    int somme(int... nombres) {
        int total = 0;
        for (int n : nombres) total += n;
        return total;
    }

    void exemple() {
        somme();              // 0 : aucun argument
        somme(1, 2, 3);       // 6
    }
}
```

## Pièges courants

- Surcharger avec un varargs et un tableau : ambiguïté.
- Appeler avec `null` : le tableau lui-même est `null`.

## À retenir

- Dernier paramètre, un seul.
- Vu comme un tableau dans la méthode.
