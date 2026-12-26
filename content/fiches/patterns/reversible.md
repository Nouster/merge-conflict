---
mot: "REVERSIBLE"
titre: "Réversible"
niveau: 2
voir_aussi: ["PATTERN", "CLASS"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une commande réversible garde de quoi défaire."
    reponse: vrai
    explication: "Son contexte."
    phrase: "Garder de quoi revenir."
  - affirmation: "Un courriel envoyé est réversible."
    reponse: faux
    explication: "Non."
    phrase: "Croire tout réversible."
---

## Définition

Une action **réversible** **peut être annulée**.

## Analogie

Un pliage qu'on défait.

## En Java

```java
interface Action { void apply(); void revert(); }   // on peut revenir
```

## Pièges courants

- Croire tout réversible.
- Ne pas stocker l'ancien état.

## À retenir

- Garder de quoi revenir.
- Penser aux effets externes.
