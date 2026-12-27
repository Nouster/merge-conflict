---
mot: "GRAPH"
titre: "Graphe"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Sans marquer les nœuds visités, un cycle boucle sans fin."
    reponse: vrai
    explication: "Il faut un ensemble."
    phrase: "Des cycles possibles."
  - affirmation: "Un graphe ne peut pas avoir de cycle."
    reponse: faux
    explication: "Il le peut."
    phrase: "Parcourir sans noter les visités."
---

## Définition

Un **graphe** est un ensemble de **nœuds et d'arêtes**.

## Analogie

Un réseau de métro.

## En Java

```java
class Graph {
    java.util.Map<String, java.util.List<String>> links = new java.util.HashMap<>();
    void add(String a, String b) { links.computeIfAbsent(a, k -> new java.util.ArrayList<>()).add(b); }
}
```

## Pièges courants

- Parcourir sans noter les visités.
- Confondre avec un arbre.

## À retenir

- Des cycles possibles.
- Noter les visités.
