---
mot: COMPARATOR
titre: Comparator
niveau: 2
voir_aussi: [COMPARABLE, TREEMAP, LAMBDA, INTERFACE]
docs:
  - titre: The Java Tutorials – Ordonner des objets
    url: https://docs.oracle.com/javase/tutorial/collections/interfaces/order.html
defis:
  - affirmation: "`Comparator` doit être implémenté par la classe des objets comparés."
    reponse: faux
    explication: "C'est un objet à part : on peut en écrire autant qu'on veut sans toucher à la classe."
    phrase: "Confondre `Comparable` et `Comparator`, très proches par le nom."
  - affirmation: "On peut trier la même liste de plusieurs façons avec des `Comparator` différents."
    reponse: vrai
    explication: "Par nom, par âge, à l'envers…"
    phrase: "Ordre externe, plusieurs possibles."
---

## Définition

Un **`Comparator`** est un objet **externe** qui définit un **ordre** entre deux éléments avec la méthode `compare`. Il permet d'avoir **plusieurs ordres** pour une même classe, ou de trier une classe qu'on ne peut pas modifier.

## Analogie

Un arbitre : selon la règle qu'on lui donne, il classe les coureurs par âge ou par temps.

## En Java

```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

class Demo {
    void exemple() {
        List<String> mots = new ArrayList<>(List.of("pomme", "kiwi", "banane"));
        mots.sort(Comparator.comparing(String::length));
        System.out.println(mots);   // [kiwi, pomme, banane]
    }
}
```

## Pièges courants

- Confondre `Comparable` et `Comparator`, très proches par le nom.
- Écrire un ordre qui n'est pas cohérent : le tri peut échouer ou donner des résultats faux.

## À retenir

- Ordre externe, plusieurs possibles.
- S'écrit volontiers avec une lambda.
