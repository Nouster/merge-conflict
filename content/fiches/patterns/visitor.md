---
mot: "VISITOR"
titre: "Visitor"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Visitor"
    url: https://refactoring.guru/fr/design-patterns/visitor
defis:
  - affirmation: "Un nouveau type d'élément oblige à modifier chaque visiteur."
    reponse: vrai
    explication: "C'est le prix du patron."
    phrase: "Ajouter une opération est facile."
  - affirmation: "Le visiteur facilite surtout l'ajout de nouvelles classes."
    reponse: faux
    explication: "Il facilite l'ajout d'opérations."
    phrase: "L'utiliser quand de nouvelles classes apparaissent souvent."
---

## Définition

Le **Visitor** ajoute une **opération** à une famille de classes **sans les modifier**.

## Analogie

L'expert qui passe de maison en maison faire la même inspection.

## En Java

```java
interface Visitor { void visit(Leaf leaf); }
class Leaf {
    void accept(Visitor v) { v.visit(this); }   // double dispatch
}
```

## Pièges courants

- L'utiliser quand de nouvelles classes apparaissent souvent.
- Exposer trop de détails internes au visiteur.

## À retenir

- Ajouter une opération est facile.
- Ajouter une classe oblige à changer tous les visiteurs.
