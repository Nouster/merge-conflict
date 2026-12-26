---
mot: "ALL"
titre: "Tous"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`allOf` échoue si l'un des futurs échoue."
    reponse: vrai
    explication: "Après qu'ils sont tous finis."
    phrase: "Il renvoie un futur sans valeur."
  - affirmation: "`allOf` se termine dès le premier futur."
    reponse: faux
    explication: "C'est `anyOf`."
    phrase: "Croire qu'il renvoie les résultats."
---

## Définition

`allOf` attend que **tous les futurs** soient terminés.

## Analogie

Attendre tout le groupe avant de partir.

## En Java

```java
class Wait {
    void all(java.util.concurrent.CompletableFuture<?> a, java.util.concurrent.CompletableFuture<?> b) {
        java.util.concurrent.CompletableFuture.allOf(a, b).join();   // tous
    }
}
```

## Pièges courants

- Croire qu'il renvoie les résultats.
- Oublier qu'une erreur le fait échouer.

## À retenir

- Il renvoie un futur sans valeur.
- `anyOf` prend le premier.
