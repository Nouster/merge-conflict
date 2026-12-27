---
mot: "TRY"
titre: "try"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Les ressources déclarées dans `try` sont fermées automatiquement."
    reponse: vrai
    explication: "Même si une erreur survient."
    phrase: "La ressource se ferme seule."
  - affirmation: "`try` sans `catch` ne compile jamais."
    reponse: faux
    explication: "`finally` ou ressources suffisent."
    phrase: "Attraper `Exception` puis ignorer."
---

## Définition

`try` ouvre un **bloc surveillé**, avec `catch`, `finally` ou ressources.

## Analogie

Essayer en gardant un filet.

## En Java

```java
class Read {
    void run() throws Exception {
        try (var r = new java.io.StringReader("x")) { r.read(); }   // fermé seul
    }
}
```

## Pièges courants

- Attraper `Exception` puis ignorer.
- Utiliser les exceptions comme des `if`.

## À retenir

- La ressource se ferme seule.
- `finally` s'exécute.
