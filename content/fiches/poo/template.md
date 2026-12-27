---
mot: TEMPLATE
titre: "Template method"
niveau: 3
voir_aussi: [OVERRIDE]
docs:
  - titre: "The Java Tutorials – Inheritance"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "La classe mère contrôle l'ordre des étapes."
    reponse: vrai
    explication: "C'est le principe."
    phrase: "Le squelette est `final`."
  - affirmation: "Chaque fille réécrit tout l'algorithme."
    reponse: faux
    explication: "Elle ne redéfinit que les étapes."
    phrase: "Laisser les filles redéfinir le squelette."
---

## Définition

La « template method » **fixe le squelette d'un algorithme** et laisse des étapes aux filles.

## Analogie

Une recette type avec des ingrédients au choix.

## En Java

```java
abstract class Tache {
  final void lancer() { preparer(); executer(); }
  abstract void preparer();
  abstract void executer();
}
```

## Pièges courants

- Laisser les filles redéfinir le squelette.
- Créer trop d'étapes obligatoires.

## À retenir

- Le squelette est `final`.
- Les filles remplissent les trous.
