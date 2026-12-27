---
mot: "TRAIT"
titre: "Trait"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Plusieurs traits peuvent s'ajouter à une même classe."
    reponse: vrai
    explication: "Contrairement à l'héritage de classe."
    phrase: "Composable."
  - affirmation: "Un trait remplace une instance."
    reponse: faux
    explication: "Il ajoute du comportement."
    phrase: "Créer des conflits de noms."
---

## Définition

Un **trait** est une **unité de comportement** qu'on compose dans des classes.

## Analogie

Une compétence ajoutée à un profil.

## En Java

```java
interface Greets {
    default String hello() { return "hi"; }   // comportement composable
}
```

## Pièges courants

- Créer des conflits de noms.
- Y garder de l'état.

## À retenir

- Composable.
- Proche d'une interface avec code.
