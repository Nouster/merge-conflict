---
mot: ROOT
titre: "Racine d'une hiérarchie"
niveau: 2
voir_aussi: [OBJECT, SUPERCLASS]
docs:
  - titre: "The Java Tutorials – Inheritance"
    url: https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html
defis:
  - affirmation: "Toute classe Java hérite de `Object`, directement ou non."
    reponse: vrai
    explication: "C'est la spécification."
    phrase: "`Object` est la racine des classes."
  - affirmation: "Une interface hérite de `Object`."
    reponse: faux
    explication: "Les interfaces n'étendent que des interfaces."
    phrase: "Croire qu'une classe sans `extends` n'a aucun parent."
---

## Définition

La racine est **la classe au sommet de l'arbre** ; en Java, c'est `Object`.

## Analogie

Le tronc d'où partent toutes les branches.

## En Java

```java
class Animal { } // hérite implicitement de Object, la racine
```

## Pièges courants

- Croire qu'une classe sans `extends` n'a aucun parent.
- Créer une racine artificielle qui fait tout.

## À retenir

- `Object` est la racine des classes.
- Ses méthodes sont partout.
