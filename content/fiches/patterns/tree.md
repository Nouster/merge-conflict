---
mot: "TREE"
titre: "Arbre"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "LAYER"]
docs:
  - titre: "Refactoring.Guru – Composite"
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "Un arbre se parcourt souvent par récursion."
    reponse: vrai
    explication: "Chaque sous-arbre est un arbre."
    phrase: "Un parent, plusieurs enfants."
  - affirmation: "Un nœud d'arbre a plusieurs parents."
    reponse: faux
    explication: "Un seul."
    phrase: "Créer un cycle."
---

## Définition

Un **arbre** est une structure **hiérarchique** à une racine, sans cycle.

## Analogie

L'organigramme d'une entreprise.

## En Java

```java
record Tree(int value, java.util.List<Tree> children) { }   // chaque nœud est un sous-arbre
```

## Pièges courants

- Créer un cycle.
- Parcourir sans limite de profondeur.

## À retenir

- Un parent, plusieurs enfants.
- La récursion s'y prête.
