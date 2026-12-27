---
mot: "HANDLE"
titre: "Poignée"
niveau: 3
voir_aussi: ["PATH", "LOG", "IDLE"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`VarHandle` permet le compare-and-set sur un champ ordinaire."
    reponse: vrai
    explication: "Depuis Java 9."
    phrase: "Bas niveau."
  - affirmation: "`VarHandle` est un fichier."
    reponse: faux
    explication: "Une référence vers une variable."
    phrase: "L'utiliser pour un simple champ."
---

## Définition

`VarHandle` est une **référence typée** vers une variable pour des accès atomiques.

## Analogie

Une poignée précise sur un tiroir.

## En Java

```java
class Box {
    private volatile int value;
    // VarHandle VALUE : compareAndSet sans AtomicInteger
}
```

## Pièges courants

- L'utiliser pour un simple champ.
- Oublier la visibilité.

## À retenir

- Bas niveau.
- Préférer `Atomic*` si possible.
