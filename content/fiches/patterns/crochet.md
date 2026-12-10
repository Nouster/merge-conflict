---
mot: CROCHET
titre: Méthode crochet (hook)
niveau: 3
voir_aussi: [TEMPLATE, HOLLYWOOD, CALLBACK]
docs:
  - titre: Refactoring.Guru – Patron de méthode
    url: https://refactoring.guru/fr/design-patterns/template-method
defis:
  - affirmation: "Une sous-classe doit redéfinir toutes les méthodes crochets."
    reponse: faux
    explication: "Elles ont un comportement par défaut, souvent vide."
    phrase: "Un crochet a un comportement par défaut, souvent vide."
  - affirmation: "Un crochet laisse une sous-classe s'insérer dans un algorithme sans le réécrire."
    reponse: vrai
    explication: "L'ordre des étapes reste fixé par la classe mère."
    phrase: "Un crochet laisse une sous-classe s'insérer dans un algorithme sans le réécrire."
---

## Définition

Une méthode **crochet** (*hook*) est une méthode **vide ou par défaut** que la classe mère appelle à un moment précis de son algorithme. Une sous-classe **peut** la redéfinir pour s'y insérer ; ce n'est pas obligatoire. C'est un outil de la Méthode modèle.

## Analogie

Un formulaire avec une case « remarques » : tu peux la remplir, ou la laisser vide.

## En Java

```java
abstract class Rapport {
    final void generer() {             // l'algorithme, fixé
        entete();
        corps();
        avantPied();                   // crochet : rien par défaut
        System.out.println("— fin —");
    }
    void entete() { System.out.println("Rapport"); }
    abstract void corps();
    void avantPied() {}                // la sous-classe peut s'y insérer
}

class RapportSigne extends Rapport {
    void corps() { System.out.println("…"); }
    @Override void avantPied() { System.out.println("Signé : la direction"); }
}
```

## Pièges courants

- Confondre crochet (facultatif) et méthode abstraite (obligatoire).
- Multiplier les crochets jusqu'à ne plus savoir dans quel ordre ils sont appelés.

## À retenir

- Un crochet a un comportement par défaut, souvent vide.
- Un crochet laisse une sous-classe s'insérer dans un algorithme sans le réécrire.
