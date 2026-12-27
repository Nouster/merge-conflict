---
mot: "ROT"
titre: "Pourriture"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un code inchangé peut casser quand le monde change."
    reponse: vrai
    explication: "API retirées."
    phrase: "Entretenir."
  - affirmation: "Un code non modifié reste toujours valable."
    reponse: faux
    explication: "Non."
    phrase: "Geler les dépendances sans suivi."
---

## Définition

La **pourriture logicielle** : un programme **se dégrade avec son environnement**.

## Analogie

Un fruit qui vieillit.

## En Java

```java
class Old {
    // dépend d'une API retirée
    void run() { }
}
```

## Pièges courants

- Geler les dépendances sans suivi.
- Ne jamais exécuter un vieux code.

## À retenir

- Entretenir.
- Tester régulièrement.
