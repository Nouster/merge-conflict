---
mot: "LOG"
titre: "Journal"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "IDLE"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un journal ordonné permet de reconstruire l'état."
    reponse: vrai
    explication: "Par rejeu."
    phrase: "Ajout seul."
  - affirmation: "On corrige un journal en effaçant."
    reponse: faux
    explication: "On ajoute."
    phrase: "Réécrire les entrées."
---

## Définition

Un **journal** est une suite **en ajout seul** d'événements.

## Analogie

Un carnet de bord.

## En Java

```java
class Log { java.util.List<String> entries = new java.util.ArrayList<>(); void append(String e) { entries.add(e); } }
```

## Pièges courants

- Réécrire les entrées.
- Journaliser des secrets.

## À retenir

- Ajout seul.
- Rejouable.
