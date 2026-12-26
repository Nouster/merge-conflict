---
mot: "FIELD"
titre: "Champ"
niveau: 1
voir_aussi: ["ENUM", "SCOPE", "VOID"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Chaque objet a sa propre valeur d'un champ non statique."
    reponse: vrai
    explication: "L'état est par instance."
    phrase: "Un champ garde l'état."
  - affirmation: "Un champ disparaît à la fin de chaque méthode."
    reponse: faux
    explication: "Il vit avec l'objet."
    phrase: "Le laisser public."
---

## Définition

Un **champ** est une **variable déclarée dans une classe**.

## Analogie

Une case d'un formulaire.

## En Java

```java
class Counter {
    private int count;   // champ : vit avec l'objet
}
```

## Pièges courants

- Le laisser public.
- Le confondre avec une variable locale.

## À retenir

- Un champ garde l'état.
- `private` par défaut.
