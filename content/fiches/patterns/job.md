---
mot: "JOB"
titre: "Job"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un job peut être relancé après un échec."
    reponse: vrai
    explication: "Il doit le supporter."
    phrase: "Idempotent."
  - affirmation: "Un job n'échoue jamais."
    reponse: faux
    explication: "Il faut prévoir."
    phrase: "Supposer qu'il ne tourne qu'une fois."
---

## Définition

Un **job** est une **tâche planifiée ou différée**.

## Analogie

Le ménage de la nuit.

## En Java

```java
class NightJob implements Runnable { public void run() { } }
```

## Pièges courants

- Supposer qu'il ne tourne qu'une fois.
- Aucune trace.

## À retenir

- Idempotent.
- Surveillé.
