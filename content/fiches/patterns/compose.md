---
mot: "COMPOSE"
titre: "Composer"
niveau: 2
voir_aussi: ["EXPLICIT", "POSTEL", "HOLLYWOOD"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "`f.compose(g)` calcule d'abord `g`."
    reponse: vrai
    explication: "Puis `f`."
    phrase: "`compose` : avant."
  - affirmation: "`compose` et `andThen` font la même chose."
    reponse: faux
    explication: "L'ordre change."
    phrase: "Confondre avec `andThen`."
---

## Définition

`compose` **enchaîne des fonctions** : `f.compose(g)` applique `g` d'abord.

## Analogie

Emballer puis étiqueter.

## En Java

```java
class Fn {
    java.util.function.Function<Integer, Integer> dbl = x -> x * 2;
    int run() { return dbl.compose((Integer x) -> x + 1).apply(3); }   // 8
}
```

## Pièges courants

- Confondre avec `andThen`.
- Composer trop loin.

## À retenir

- `compose` : avant.
- `andThen` : après.
