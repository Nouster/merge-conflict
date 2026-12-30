---
mot: "ENTROPY"
titre: "Entropie logicielle"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Chaque changement non nettoyé augmente le désordre."
    reponse: vrai
    explication: "Il s'accumule."
    phrase: "Entretenir en continu."
  - affirmation: "Un code jamais relu s'améliore tout seul."
    reponse: faux
    explication: "Il se dégrade."
    phrase: "Attendre la grande refonte."
---

## Définition

L'**entropie logicielle** : le désordre **croît** si personne n'entretient.

## Analogie

Un jardin laissé à l'abandon.

## En Java

```java
class Old {
    // trois styles d'écriture et aucun ménage
    int a, B_;
}
```

## Pièges courants

- Attendre la grande refonte.
- Ignorer les petites dégradations.

## À retenir

- Entretenir en continu.
- Règle du scout.
