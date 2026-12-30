---
mot: "CHILD"
titre: "Enfant"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "LAYER"]
docs:
  - titre: "Refactoring.Guru – Composite"
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "Un composite peut avoir des enfants qui sont eux-mêmes des composites."
    reponse: vrai
    explication: "L'arbre se prolonge."
    phrase: "Le parent garde ses enfants."
  - affirmation: "Un enfant a toujours des enfants."
    reponse: faux
    explication: "Une feuille n'en a pas."
    phrase: "Ajouter un nœud à deux parents."
---

## Définition

Un **enfant** est un élément **contenu** dans un nœud parent.

## Analogie

Un fichier dans un dossier.

## En Java

```java
class Folder {
    java.util.List<Object> children = new java.util.ArrayList<>();
    void add(Object child) { children.add(child); }
}
```

## Pièges courants

- Ajouter un nœud à deux parents.
- Créer des cycles.

## À retenir

- Le parent garde ses enfants.
- La feuille n'en a pas.
