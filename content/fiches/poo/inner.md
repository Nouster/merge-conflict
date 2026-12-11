---
mot: INNER
titre: Classe interne
niveau: 2
voir_aussi: [CLASSE, STATIQUE, ENCAPSULATION, ANONYME]
docs:
  - titre: The Java Tutorials – Classes imbriquées
    url: https://docs.oracle.com/javase/tutorial/java/javaOO/nested.html
defis:
  - affirmation: "Une classe interne non statique peut exister sans instance de la classe englobante."
    reponse: faux
    explication: "Elle est liée à une instance de la classe englobante ; seule la classe `static` imbriquée en est indépendante."
    phrase: "Oublier qu'elle garde une référence cachée vers l'instance englobante : risque de mémoire retenue."
  - affirmation: "Une classe interne accède aux attributs privés de la classe englobante."
    reponse: vrai
    explication: "C'est une de ses principales raisons d'être."
    phrase: "Voit même les attributs privés."
---

## Définition

Une **classe interne** est une classe **déclarée à l'intérieur d'une autre**. Non statique, elle est liée à une **instance** de la classe englobante et peut utiliser ses attributs, même privés. Elle sert quand deux classes sont étroitement liées.

## Analogie

Un tiroir à l'intérieur d'un meuble : il n'a de sens que dans ce meuble.

## En Java

```java
class Compte {
    private int solde = 100;

    class Operation {                 // interne : voit les membres de Compte
        int solde() { return solde; }
    }

    void exemple() {
        Operation o = new Operation();
        System.out.println(o.solde());
    }
}
```

## Pièges courants

- Oublier qu'elle garde une référence cachée vers l'instance englobante : risque de mémoire retenue.
- La rendre interne alors qu'elle n'a pas besoin de l'instance : une classe `static` suffit.

## À retenir

- Liée à une instance englobante.
- Voit même les attributs privés.
