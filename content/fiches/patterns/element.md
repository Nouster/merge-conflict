---
mot: "ELEMENT"
titre: "Élément"
niveau: 2
voir_aussi: ["ORIGIN", "ACCEPT", "PREDICATE"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Une nouvelle opération n'oblige pas à modifier les éléments."
    reponse: vrai
    explication: "Un visiteur suffit."
    phrase: "L'élément accepte."
  - affirmation: "L'élément contient toutes les opérations."
    reponse: faux
    explication: "Elles sont chez le visiteur."
    phrase: "Ajouter souvent des éléments nouveaux."
---

## Définition

Dans le visiteur, un **élément** est l'objet **visité**, avec `accept`.

## Analogie

La salle qu'un guide fait visiter.

## En Java

```java
interface Element { void accept(Visitor v); }
interface Visitor { void visit(Element e); }
```

## Pièges courants

- Ajouter souvent des éléments nouveaux.
- Exposer trop d'état.

## À retenir

- L'élément accepte.
- Le visiteur agit.
