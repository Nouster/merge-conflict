---
mot: BASE
titre: "Classe de base"
niveau: 1
voir_aussi: [SUPERCLASS, EXTENDS]
docs:
  - titre: "The Java Tutorials – Inheritance"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Une classe de base transmet ses membres à ses filles."
    reponse: vrai
    explication: "C'est le principe de l'héritage."
    phrase: "Base = superclasse."
  - affirmation: "La classe de base hérite de la classe dérivée."
    reponse: faux
    explication: "C'est l'inverse : la dérivée hérite de la base."
    phrase: "Entendre « base » comme « base de données » dans ce contexte."
---

## Définition

La « classe de base » est **celle dont d'autres héritent**. Le terme est courant en C++ et C# ; Java dit superclasse.

## Analogie

Les fondations d'un immeuble : les étages s'appuient dessus.

## En Java

```java
class Forme { }
class Cercle extends Forme { } // Forme est la base
```

## Pièges courants

- Entendre « base » comme « base de données » dans ce contexte.
- Mettre dans la base des méthodes que seules certaines filles utilisent.

## À retenir

- Base = superclasse.
- Elle porte ce qui est commun.
