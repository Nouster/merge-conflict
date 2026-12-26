---
mot: "LEAF"
titre: "Feuille"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "LAYER"]
docs:
  - titre: "Refactoring.Guru – Composite"
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "Une feuille n'a pas d'enfant."
    reponse: vrai
    explication: "Elle termine la branche."
    phrase: "La feuille fait le travail."
  - affirmation: "La feuille est le sommet de l'arbre."
    reponse: faux
    explication: "C'est la racine."
    phrase: "Lui donner des méthodes `add` sans sens."
---

## Définition

Une **feuille** est un élément **sans enfant** dans un arbre.

## Analogie

Un fichier dans un dossier.

## En Java

```java
interface Item { int size(); }
record File(int size) implements Item { }   // feuille
```

## Pièges courants

- Lui donner des méthodes `add` sans sens.
- La confondre avec la racine.

## À retenir

- La feuille fait le travail.
- Elle partage l'interface du composite.
