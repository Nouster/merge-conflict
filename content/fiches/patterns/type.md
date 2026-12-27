---
mot: "TYPE"
titre: "Type"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un type métier empêche de mélanger deux chaînes."
    reponse: vrai
    explication: "Email contre nom."
    phrase: "Des types précis."
  - affirmation: "Un type ne sert qu'à la documentation."
    reponse: faux
    explication: "Il est vérifié."
    phrase: "Tout typer en `String`."
---

## Définition

Un **type** définit **quelles valeurs** et **quelles opérations** sont permises.

## Analogie

La forme d'une pièce de puzzle.

## En Java

```java
record Email(String value) { }   // un type métier, pas un String nu
```

## Pièges courants

- Tout typer en `String`.
- Contourner avec des casts.

## À retenir

- Des types précis.
- Le compilateur aide.
