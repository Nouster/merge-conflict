---
mot: "UNDO"
titre: "Annuler"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "L'annulation suit l'ordre inverse."
    reponse: vrai
    explication: "Dernier d'abord."
    phrase: "Pile des actions."
  - affirmation: "On annule d'abord la plus ancienne action."
    reponse: faux
    explication: "La plus récente."
    phrase: "Oublier de sauver l'ancien état."
---

## Définition

**Annuler** défait **la dernière action**, souvent grâce au patron Command.

## Analogie

La gomme.

## En Java

```java
interface Command { void execute(); void undo(); }   // inversible
```

## Pièges courants

- Oublier de sauver l'ancien état.
- Annuler hors ordre.

## À retenir

- Pile des actions.
- Chaque commande sait s'inverser.
