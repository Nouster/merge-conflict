---
mot: "FLUSH"
titre: "Vidage"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un `flush` JPA envoie le SQL sans valider la transaction."
    reponse: vrai
    explication: "On peut encore annuler."
    phrase: "Avant la lecture."
  - affirmation: "`flush` valide la transaction."
    reponse: faux
    explication: "Seul commit."
    phrase: "Confondre flush et commit."
---

## Définition

**Vider** un tampon **pousse les données** vers leur destination.

## Analogie

Expédier la boîte aux lettres.

## En Java

```java
class Fl { void go(java.io.Writer w) throws java.io.IOException { w.flush(); } }
```

## Pièges courants

- Confondre flush et commit.
- Flusher à chaque ligne.

## À retenir

- Avant la lecture.
- Pas un commit.
