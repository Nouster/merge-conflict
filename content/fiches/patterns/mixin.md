---
mot: "MIXIN"
titre: "Mixin"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une interface à méthodes `default` peut jouer ce rôle."
    reponse: vrai
    explication: "Elle apporte du code."
    phrase: "En Java : méthodes `default`."
  - affirmation: "Java permet d'hériter de plusieurs classes pour créer un mixin."
    reponse: faux
    explication: "Il n'y a qu'une classe mère."
    phrase: "Y mettre de l'état partagé."
---

## Définition

Un **mixin** ajoute un **comportement réutilisable** à des classes sans rapport.

## Analogie

Des garnitures ajoutées à différentes glaces.

## En Java

```java
interface Loggable {
    default void log(String s) { System.out.println(s); }   // comportement ajouté
}
class Order implements Loggable { }
```

## Pièges courants

- Y mettre de l'état partagé.
- En mélanger trop.

## À retenir

- En Java : méthodes `default`.
- Une classe peut en recevoir plusieurs.
