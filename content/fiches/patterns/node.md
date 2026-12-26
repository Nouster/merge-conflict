---
mot: "NODE"
titre: "Nœud"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "LAYER"]
docs:
  - titre: "Refactoring.Guru – Composite"
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "Un nœud peut contenir d'autres nœuds."
    reponse: vrai
    explication: "C'est la structure d'arbre."
    phrase: "Une feuille est un nœud sans enfant."
  - affirmation: "Tous les nœuds ont au moins un enfant."
    reponse: faux
    explication: "Les feuilles n'en ont pas."
    phrase: "Créer des cycles dans un arbre."
---

## Définition

Un **nœud** est un **élément d'un arbre ou d'un graphe**, relié à d'autres.

## Analogie

Un carrefour sur une carte.

## En Java

```java
record Node(int value, java.util.List<Node> children) { }   // nœud et ses liens
```

## Pièges courants

- Créer des cycles dans un arbre.
- Parcourir récursivement sans condition d'arrêt.

## À retenir

- Une feuille est un nœud sans enfant.
- La racine n'a pas de parent.
