---
mot: "NOOP"
titre: "NoOp"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un objet qui ne fait rien remplace une référence nulle."
    reponse: vrai
    explication: "Sans test."
    phrase: "Null Object."
  - affirmation: "Un NoOp lève une exception."
    reponse: faux
    explication: "Il ne fait rien."
    phrase: "L'utiliser et masquer une panne."
---

## Définition

Un objet **NoOp** **ne fait rien**, pour éviter les tests de `null`.

## Analogie

Un interrupteur factice.

## En Java

```java
interface Logger { void log(String s); }
class NoopLogger implements Logger { public void log(String s) { } }
```

## Pièges courants

- L'utiliser et masquer une panne.
- Oublier qu'il est actif.

## À retenir

- Null Object.
- Pas de `if`.
