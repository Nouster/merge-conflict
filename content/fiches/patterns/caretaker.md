---
mot: "CARETAKER"
titre: "Gardien"
niveau: 2
voir_aussi: ["ORIGIN", "ACCEPT", "PREDICATE"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Le gardien ne connaît pas le contenu des sauvegardes."
    reponse: vrai
    explication: "Encapsulation."
    phrase: "Il garde."
  - affirmation: "Le gardien restaure les champs lui-même."
    reponse: faux
    explication: "L'originator le fait."
    phrase: "Modifier les mementos."
---

## Définition

Le **gardien** conserve les mementos **sans les lire**.

## Analogie

Le coffre d'une banque.

## En Java

```java
record Memento(String state) { }
class Caretaker { java.util.Deque<Memento> history = new java.util.ArrayDeque<>(); void keep(Memento m) { history.push(m); } }
```

## Pièges courants

- Modifier les mementos.
- Garder un historique sans limite.

## À retenir

- Il garde.
- Il ne lit pas.
