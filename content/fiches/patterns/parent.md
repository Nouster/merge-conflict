---
mot: "PARENT"
titre: "Parent"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "LAYER"]
docs:
  - titre: "Refactoring.Guru – Composite"
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "La racine d'un arbre n'a pas de parent."
    reponse: vrai
    explication: "Elle est en haut."
    phrase: "La racine n'a pas de parent."
  - affirmation: "Un nœud a toujours plusieurs parents."
    reponse: faux
    explication: "Un arbre en donne un seul."
    phrase: "Oublier de mettre à jour le parent en déplaçant un enfant."
---

## Définition

Le **parent** est le nœud qui **contient d'autres nœuds** dans un arbre.

## Analogie

Un dossier et ses fichiers.

## En Java

```java
class Node {
    Node parent;   // remonte d'un niveau
    void add(Node child) { child.parent = this; }
}
```

## Pièges courants

- Oublier de mettre à jour le parent en déplaçant un enfant.
- Créer des cycles.

## À retenir

- La racine n'a pas de parent.
- Le lien parent facilite la remontée.
