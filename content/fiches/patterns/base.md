---
mot: "BASE"
titre: "Base"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Changer une classe de base peut casser les sous-classes."
    reponse: vrai
    explication: "C'est la fragilité."
    phrase: "Fragile si elle change."
  - affirmation: "Une classe de base n'a aucun effet sur les enfants."
    reponse: faux
    explication: "Ils en héritent."
    phrase: "La modifier sans tester les enfants."
---

## Définition

La **classe de base** est celle dont **d'autres héritent**.

## Analogie

Les fondations communes.

## En Java

```java
abstract class Base {
    void run() { body(); }
    abstract void body();   // les enfants complètent
}
```

## Pièges courants

- La modifier sans tester les enfants.
- Y empiler tout.

## À retenir

- Fragile si elle change.
- La composition aide.
