---
mot: BLOCK
titre: "Bloc"
niveau: 1
voir_aussi: [SCOPE, STATEMENT]
docs:
  - titre: "The Java Tutorials – Expressions, Statements, and Blocks"
    url: https://docs.oracle.com/javase/tutorial/java/nutsandbolts/expressions.html
defis:
  - affirmation: "Une variable d'un bloc disparaît à sa sortie."
    reponse: vrai
    explication: "Sa portée est limitée."
    phrase: "Accolades = bloc."
  - affirmation: "Sans accolades, un `if` couvre toutes les lignes indentées."
    reponse: faux
    explication: "Il ne couvre qu'une instruction."
    phrase: "Utiliser après le bloc une variable déclarée dedans."
---

## Définition

Un bloc est un **groupe d'instructions entre accolades**. Ses variables locales n'existent que dedans.

## Analogie

Une parenthèse dans un texte : ce qu'on y ouvre s'y referme.

## En Java

```java
class Exemple {
  void exemple() {
    int total = 0;
    {
      int temporaire = 5; // n'existe que dans ce bloc
      total += temporaire;
    }
  }
}
```

## Pièges courants

- Utiliser après le bloc une variable déclarée dedans.
- Omettre les accolades d'un `if` puis ajouter une seconde ligne.

## À retenir

- Accolades = bloc.
- La portée s'arrête à la fin.
