---
mot: "INHERIT"
titre: "Hériter"
niveau: 1
voir_aussi: ["ENUM", "SCOPE", "VOID"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "L'héritage crée un lien fort entre parent et enfant."
    reponse: vrai
    explication: "Le parent contraint l'enfant."
    phrase: "Héritage : « est un »."
  - affirmation: "Une sous-classe ne dépend en rien de son parent."
    reponse: faux
    explication: "Elle en dépend beaucoup."
    phrase: "Hériter pour une simple réutilisation."
---

## Définition

**Hériter**, c'est **recevoir les champs et méthodes** d'une classe parente.

## Analogie

Un enfant qui reçoit les traits de ses parents.

## En Java

```java
class Vehicle { int wheels; }
class Car extends Vehicle { }   // reçoit wheels
```

## Pièges courants

- Hériter pour une simple réutilisation.
- Casser le contrat du parent.

## À retenir

- Héritage : « est un ».
- Sinon, composer.
