---
mot: "OBJECT"
titre: "Objet"
niveau: 1
voir_aussi: ["ENUM", "SCOPE", "VOID"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Toute classe Java hérite d'`Object`."
    reponse: vrai
    explication: "Directement ou non."
    phrase: "Un objet a état et comportement."
  - affirmation: "Un objet Java n'a jamais de méthodes."
    reponse: faux
    explication: "Il en hérite au moins d'`Object`."
    phrase: "Réduire les objets à des sacs de données."
---

## Définition

Un **objet** réunit un **état** (des champs) et un **comportement** (des méthodes).

## Analogie

Une voiture : elle a une couleur et peut rouler.

## En Java

```java
class Car {
    String color = "red";           // état
    void drive() { }                // comportement
}
```

## Pièges courants

- Réduire les objets à des sacs de données.
- Exposer l'état sans contrôle.

## À retenir

- Un objet a état et comportement.
- `Object` est la racine des classes Java.
