---
mot: "SEAL"
titre: "Sceller"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un `switch` sur un type scellé peut se passer de `default`."
    reponse: vrai
    explication: "Il est exhaustif."
    phrase: "Le compilateur vérifie."
  - affirmation: "Sceller autorise toute classe à étendre."
    reponse: faux
    explication: "Seules les listées."
    phrase: "Sceller trop tôt."
---

## Définition

**Sceller** un type **ferme la liste** de ses sous-types.

## Analogie

Une enveloppe cachetée.

## En Java

```java
sealed interface Pay permits Card { }
record Card() implements Pay { }   // liste close
```

## Pièges courants

- Sceller trop tôt.
- Croire qu'un record hérite.

## À retenir

- Le compilateur vérifie.
- Java 17.
