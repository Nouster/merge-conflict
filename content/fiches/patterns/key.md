---
mot: "KEY"
titre: "Clé"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Les messages d'une même clé sont lus dans l'ordre."
    reponse: vrai
    explication: "Dans la partition."
    phrase: "Même clé, même ordre."
  - affirmation: "L'ordre global d'un topic est garanti."
    reponse: faux
    explication: "Par partition."
    phrase: "Une clé très dominante."
---

## Définition

La **clé** d'un message **choisit sa partition** et garde l'ordre.

## Analogie

Le numéro de guichet.

## En Java

```java
class Part { int of(String key, int n) { return Math.floorMod(key.hashCode(), n); } }
```

## Pièges courants

- Une clé très dominante.
- Aucune clé quand l'ordre compte.

## À retenir

- Même clé, même ordre.
- Répartir.
