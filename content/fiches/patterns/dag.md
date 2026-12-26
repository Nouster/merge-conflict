---
mot: "DAG"
titre: "DAG"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un DAG admet un ordre où chaque tâche suit ses dépendances."
    reponse: vrai
    explication: "Tri topologique."
    phrase: "Tri topologique."
  - affirmation: "Un DAG peut boucler."
    reponse: faux
    explication: "Jamais."
    phrase: "Créer un cycle."
---

## Définition

Un **DAG** est un **graphe orienté sans cycle**.

## Analogie

Les étapes d'une recette sans retour.

## En Java

```java
class Dag { java.util.Map<String, java.util.List<String>> next = new java.util.HashMap<>(); }
```

## Pièges courants

- Créer un cycle.
- Ordonner au hasard.

## À retenir

- Tri topologique.
- Parallélisme possible.
