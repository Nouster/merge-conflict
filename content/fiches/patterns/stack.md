---
mot: "STACK"
titre: "Pile"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "LAYER"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`ArrayDeque` peut servir de pile en Java."
    reponse: vrai
    explication: "La documentation le recommande."
    phrase: "Dernier entré, premier sorti."
  - affirmation: "Une pile rend d'abord le plus ancien élément."
    reponse: faux
    explication: "C'est la file."
    phrase: "Utiliser l'ancienne classe `Stack` au lieu de `ArrayDeque`."
---

## Définition

Une **pile** rend en premier le **dernier élément posé** (LIFO).

## Analogie

Une pile d'assiettes.

## En Java

```java
class Undo {
    java.util.Deque<String> stack = new java.util.ArrayDeque<>();
    void demo() { stack.push("a"); stack.push("b"); stack.pop(); }   // rend "b"
}
```

## Pièges courants

- Utiliser l'ancienne classe `Stack` au lieu de `ArrayDeque`.
- Dépiler une pile vide.

## À retenir

- Dernier entré, premier sorti.
- `push` ajoute, `pop` retire.
