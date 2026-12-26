---
mot: "SQL"
titre: "SQL"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une requête préparée protège contre l'injection SQL."
    reponse: vrai
    explication: "Les valeurs sont séparées."
    phrase: "Paramètres liés."
  - affirmation: "La concaténation est sûre."
    reponse: faux
    explication: "Non."
    phrase: "Concaténer les entrées."
---

## Définition

**SQL** est le **langage** des bases relationnelles.

## Analogie

La langue du bibliothécaire.

## En Java

```java
class Q { String query = "SELECT * FROM users WHERE id = ?"; }
```

## Pièges courants

- Concaténer les entrées.
- `SELECT *` partout.

## À retenir

- Paramètres liés.
- Index.
