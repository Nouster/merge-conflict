---
mot: "RAVIOLI"
titre: "Code raviolis"
niveau: 1
voir_aussi: ["SPAGHETTI", "ENVY", "RENAME"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Trop d'objets minuscules rendent le flux difficile à suivre."
    reponse: vrai
    explication: "On saute de classe en classe."
    phrase: "La bonne taille compte."
  - affirmation: "Plus il y a de classes, plus le code est clair."
    reponse: faux
    explication: "Pas toujours."
    phrase: "Créer une classe pour chaque ligne."
---

## Définition

Le **code raviolis** : **tant de petits objets** qu'on ne suit plus le fil.

## Analogie

Un puzzle de mille pièces minuscules.

## En Java

```java
class A { B b = new B(); void go() { b.go(); } }
class B { C c = new C(); void go() { c.go(); } }
class C { void go() { } }   // trois classes pour rien
```

## Pièges courants

- Créer une classe pour chaque ligne.
- Confondre petit et simple.

## À retenir

- La bonne taille compte.
- Regrouper ce qui change ensemble.
