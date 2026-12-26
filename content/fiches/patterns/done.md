---
mot: "DONE"
titre: "Terminé"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un futur terminé peut l'être sur une erreur."
    reponse: vrai
    explication: "`isDone` reste vrai."
    phrase: "Terminé ou annulé."
  - affirmation: "`isDone` garantit le succès."
    reponse: faux
    explication: "Non."
    phrase: "Boucler activement sur `isDone`."
---

## Définition

`isDone` dit si un **futur est terminé**, sans bloquer.

## Analogie

Regarder si le four a sonné.

## En Java

```java
class Poll {
    boolean ready(java.util.concurrent.Future<?> f) { return f.isDone(); }   // non bloquant
}
```

## Pièges courants

- Boucler activement sur `isDone`.
- Croire que « done » veut dire réussi.

## À retenir

- Terminé ou annulé.
- `get` donne le résultat.
