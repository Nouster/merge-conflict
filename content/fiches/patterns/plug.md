---
mot: "PLUG"
titre: "Branchement"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une implémentation se branche sans toucher au code appelant."
    reponse: vrai
    explication: "Grâce à l'interface."
    phrase: "Contrat clair."
  - affirmation: "Brancher exige de recompiler le cœur."
    reponse: faux
    explication: "Non."
    phrase: "Ports trop spécifiques."
---

## Définition

**Brancher** un composant sur un port, sans modifier le cœur.

## Analogie

Une clé USB.

## En Java

```java
interface Driver { void open(); }
class Device implements Driver { public void open() { } }
```

## Pièges courants

- Ports trop spécifiques.
- Dépendances croisées.

## À retenir

- Contrat clair.
- Interchangeable.
