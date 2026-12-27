---
mot: "TWO"
titre: "Deux"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Tous les participants votent avant la validation."
    reponse: vrai
    explication: "Un refus annule."
    phrase: "Voter puis valider."
  - affirmation: "Le 2PC valide sans préparation."
    reponse: faux
    explication: "Il y en a une."
    phrase: "Oublier que le coordinateur peut tomber."
---

## Définition

Le **two-phase commit** valide une transaction répartie en **préparation puis validation**.

## Analogie

Un mariage : chacun dit oui, puis c'est acté.

## En Java

```java
interface Participant { boolean prepare(); void commit(); }   // deux phases
```

## Pièges courants

- Oublier que le coordinateur peut tomber.
- L'utiliser à large échelle.

## À retenir

- Voter puis valider.
- Bloquant.
