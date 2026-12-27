---
mot: "THEME"
titre: "Thème"
niveau: 2
voir_aussi: ["RELEASE", "TOOLKIT", "REUSING"]
docs:
  - titre: "Refactoring.Guru – Patrons de création"
    url: https://refactoring.guru/fr/design-patterns/creational-patterns
defis:
  - affirmation: "Une fabrique abstraite garantit des éléments assortis."
    reponse: vrai
    explication: "Du même thème."
    phrase: "Cohérence."
  - affirmation: "Un thème se compose d'éléments au hasard."
    reponse: faux
    explication: "Assortis."
    phrase: "Mélanger deux thèmes."
---

## Définition

Un **thème** est une **famille d'éléments visuels** assortis.

## Analogie

Une collection de vêtements coordonnés.

## En Java

```java
interface Theme { String button(); String border(); }   // famille cohérente
```

## Pièges courants

- Mélanger deux thèmes.
- Des couleurs en dur.

## À retenir

- Cohérence.
- Changer d'un bloc.
