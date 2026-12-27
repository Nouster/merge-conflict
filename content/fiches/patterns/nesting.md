---
mot: "NESTING"
titre: "Imbrication"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Sortir tôt aplatit le code."
    reponse: vrai
    explication: "Moins de niveaux."
    phrase: "Clauses de garde."
  - affirmation: "Plus d'imbrication clarifie."
    reponse: faux
    explication: "Non."
    phrase: "Empiler les `if`."
---

## Définition

L'**imbrication** profonde rend le code **difficile à suivre**.

## Analogie

Des boîtes dans des boîtes.

## En Java

```java
class Flat { String f(Object o) { if (o == null) return "rien"; return o.toString(); } }
```

## Pièges courants

- Empiler les `if`.
- Ignorer les sorties anticipées.

## À retenir

- Clauses de garde.
- Extraire.
