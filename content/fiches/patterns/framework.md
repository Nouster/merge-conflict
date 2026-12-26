---
mot: "FRAMEWORK"
titre: "Framework"
niveau: 1
voir_aussi: ["ADAPT", "DTO", "SERVICE"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Un framework appelle le code que vous écrivez."
    reponse: vrai
    explication: "C'est l'inversion de contrôle."
    phrase: "Il mène, vous complétez."
  - affirmation: "Un framework et une bibliothèque fonctionnent de la même façon."
    reponse: faux
    explication: "Le sens des appels diffère."
    phrase: "Combattre sa structure."
---

## Définition

Un **framework** est un **socle** qui impose sa structure et **appelle votre code**.

## Analogie

Un échafaudage où l'on pose ses briques.

## En Java

```java
interface Job { void run(); }
class Scheduler {
    void start(Job job) { job.run(); }   // le framework appelle
}
```

## Pièges courants

- Combattre sa structure.
- Le choisir sans besoin.

## À retenir

- Il mène, vous complétez.
- Il accélère si on suit ses règles.
