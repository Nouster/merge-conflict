---
mot: "TOOLKIT"
titre: "Boîte à outils"
niveau: 2
voir_aussi: ["RELEASE", "REUSING", "MUTEX"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "Abstract Factory évite de mêler des composants de toolkits différents."
    reponse: vrai
    explication: "Une famille à la fois."
    phrase: "Il fournit des briques."
  - affirmation: "Un toolkit est toujours un framework complet."
    reponse: faux
    explication: "C'est une bibliothèque de composants."
    phrase: "Mélanger deux familles de composants."
---

## Définition

Un **toolkit** est un **ensemble de composants** prêts à assembler.

## Analogie

Une caisse à outils.

## En Java

```java
interface Button { }
interface Toolkit { Button button(); }   // famille de composants
```

## Pièges courants

- Mélanger deux familles de composants.
- Dépendre d'un toolkit partout.

## À retenir

- Il fournit des briques.
- L'Abstract Factory l'abstrait.
