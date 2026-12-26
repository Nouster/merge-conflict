---
mot: "WHOLE"
titre: "Tout"
niveau: 1
voir_aussi: ["TARGET", "WRAP", "LAYER"]
docs:
  - titre: "Refactoring.Guru – Composite"
    url: https://refactoring.guru/fr/design-patterns/composite
defis:
  - affirmation: "En composition, les parties sont créées et gérées par le tout."
    reponse: vrai
    explication: "Elles lui appartiennent."
    phrase: "Le tout gère ses parties."
  - affirmation: "Un tout hérite de ses parties."
    reponse: faux
    explication: "Il les contient."
    phrase: "Confondre tout et héritage."
---

## Définition

Le **tout** (whole) est l'ensemble qui **contient des parties** et les traite.

## Analogie

Une voiture et ses roues.

## En Java

```java
class Wheel { }
class Car {
    private final Wheel[] wheels = { new Wheel(), new Wheel() };   // le tout contient
}
```

## Pièges courants

- Confondre tout et héritage.
- Exposer les parties à tous.

## À retenir

- Le tout gère ses parties.
- En composition, leur vie est liée.
