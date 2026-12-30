---
mot: "HIERARCHY"
titre: "Hiérarchie"
niveau: 2
voir_aussi: ["PATTERN", "CLASS"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "La profondeur excessive complique la lecture."
    reponse: vrai
    explication: "Préférer plat."
    phrase: "Un parent, des enfants."
  - affirmation: "Une hiérarchie n'a jamais de racine."
    reponse: faux
    explication: "Elle en a une."
    phrase: "Trop de niveaux."
---

## Définition

Une **hiérarchie** ordonne des éléments en **niveaux parents et enfants**.

## Analogie

Une arborescence de dossiers.

## En Java

```java
class Node {
    Node parent;
    java.util.List<Node> children = new java.util.ArrayList<>();
}
```

## Pièges courants

- Trop de niveaux.
- Des cycles.

## À retenir

- Un parent, des enfants.
- Récursivité naturelle.
