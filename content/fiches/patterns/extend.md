---
mot: "EXTEND"
titre: "Étendre"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "En Java, une classe n'étend qu'une seule classe."
    reponse: vrai
    explication: "Mais plusieurs interfaces."
    phrase: "`extends` crée une relation « est un »."
  - affirmation: "Une classe Java peut étendre plusieurs classes."
    reponse: faux
    explication: "Une seule."
    phrase: "Étendre seulement pour réutiliser deux méthodes."
---

## Définition

**Étendre** un comportement, c'est **l'enrichir** par héritage ou par composition.

## Analogie

Ajouter une aile à une maison.

## En Java

```java
class Animal { void eat() { } }
class Dog extends Animal { void bark() { } }   // étend
```

## Pièges courants

- Étendre seulement pour réutiliser deux méthodes.
- Créer des hiérarchies profondes.

## À retenir

- `extends` crée une relation « est un ».
- La composition est une autre voie.
