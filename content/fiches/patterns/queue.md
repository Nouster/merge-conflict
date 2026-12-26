---
mot: "QUEUE"
titre: "File"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "`poll` rend `null` sur une file vide."
    reponse: vrai
    explication: "Sans lever d'exception."
    phrase: "Premier entré, premier sorti."
  - affirmation: "Une file rend d'abord le dernier ajouté."
    reponse: faux
    explication: "C'est la pile."
    phrase: "La confondre avec la pile."
---

## Définition

Une **file** sert en premier le **premier arrivé** (FIFO).

## Analogie

La queue à la boulangerie.

## En Java

```java
class Jobs {
    java.util.Queue<String> queue = new java.util.ArrayDeque<>();
    void demo() { queue.offer("a"); queue.offer("b"); queue.poll(); }   // rend "a"
}
```

## Pièges courants

- La confondre avec la pile.
- Ignorer le cas de la file vide.

## À retenir

- Premier entré, premier sorti.
- `offer` ajoute, `poll` retire.
