---
mot: "ANY"
titre: "anyOf"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`anyOf` peut finir sur une erreur si le premier échoue."
    reponse: vrai
    explication: "Même s'il reste des succès."
    phrase: "Premier gagne."
  - affirmation: "`anyOf` attend tout le monde."
    reponse: faux
    explication: "Seul `allOf`."
    phrase: "Croire qu'il annule les autres."
---

## Définition

`anyOf` se termine dès que **l'un des futurs** finit.

## Analogie

Prendre le premier taxi arrivé.

## En Java

```java
class Race2 { Object first(java.util.concurrent.CompletableFuture<?> a, java.util.concurrent.CompletableFuture<?> b) { return java.util.concurrent.CompletableFuture.anyOf(a, b).join(); } }
```

## Pièges courants

- Croire qu'il annule les autres.
- Ignorer un échec rapide.

## À retenir

- Premier gagne.
- Les autres continuent.
