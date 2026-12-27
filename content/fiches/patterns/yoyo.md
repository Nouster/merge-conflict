---
mot: "YOYO"
titre: "Problème du yoyo"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Trop de niveaux d'héritage rendent le flux difficile à suivre."
    reponse: vrai
    explication: "On saute partout."
    phrase: "Hiérarchies courtes."
  - affirmation: "L'héritage profond facilite la lecture."
    reponse: faux
    explication: "Il la complique."
    phrase: "Empiler cinq niveaux d'héritage."
---

## Définition

Le **problème du yoyo** : lire un appel oblige à **monter et descendre** la hiérarchie.

## Analogie

Un jeu de piste entre étages.

## En Java

```java
class A { void run() { step(); } void step() { } }
class B extends A { void step() { } }   // il faut lire A puis B
```

## Pièges courants

- Empiler cinq niveaux d'héritage.
- Redéfinir par petits bouts.

## À retenir

- Hiérarchies courtes.
- Composer plutôt.
