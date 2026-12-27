---
mot: "DIRTY"
titre: "Lecture sale"
niveau: 3
voir_aussi: ["HANDLE", "PATH", "LOG"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Si la transaction source annule, la valeur lue n'a jamais existé."
    reponse: vrai
    explication: "Danger."
    phrase: "Niveau le plus bas."
  - affirmation: "La lecture sale montre une donnée validée."
    reponse: faux
    explication: "Non validée."
    phrase: "Autoriser ces lectures sans raison."
---

## Définition

Une **lecture sale** voit une donnée **non validée**.

## Analogie

Lire un brouillon.

## En Java

```java
class Dirty { /* niveau READ_UNCOMMITTED */ }
```

## Pièges courants

- Autoriser ces lectures sans raison.
- Croire la base à l'abri.

## À retenir

- Niveau le plus bas.
- À éviter.
