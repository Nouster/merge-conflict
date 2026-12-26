---
mot: "RAW"
titre: "Type brut"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Le type brut désactive les vérifications génériques."
    reponse: vrai
    explication: "Risque de `ClassCastException`."
    phrase: "Toujours paramétrer."
  - affirmation: "`List` et `List<?>` sont identiques."
    reponse: faux
    explication: "Non."
    phrase: "L'employer par facilité."
---

## Définition

Un **type brut** est un type générique **sans paramètre**.

## Analogie

Une boîte sans étiquette.

## En Java

```java
class Raw { java.util.List<?> safe = new java.util.ArrayList<>(); }   // préférer au type brut
```

## Pièges courants

- L'employer par facilité.
- Ignorer les avertissements.

## À retenir

- Toujours paramétrer.
- `?` si inconnu.
