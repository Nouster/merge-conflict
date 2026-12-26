---
mot: "MEDIATOR"
titre: "Mediator"
niveau: 1
voir_aussi: ["ITERATOR", "OBSERVER", "HANDLER"]
docs:
  - titre: "Refactoring.Guru – Mediator"
    url: https://refactoring.guru/fr/design-patterns/mediator
defis:
  - affirmation: "Le médiateur réduit les liens directs entre objets."
    reponse: vrai
    explication: "Ils passent par lui."
    phrase: "Les objets ne se connaissent plus."
  - affirmation: "Avec un médiateur, chaque objet référence tous les autres."
    reponse: faux
    explication: "Il ne connaît que le médiateur."
    phrase: "Laisser le médiateur grossir jusqu'à tout savoir."
---

## Définition

Le **Mediator** centralise les **échanges entre objets** : ils se parlent à travers lui.

## Analogie

La tour de contrôle d'un aéroport.

## En Java

```java
class Room {
    private final java.util.List<java.util.function.Consumer<String>> users = new java.util.ArrayList<>();
    void send(String message) { users.forEach(u -> u.accept(message)); }   // tout passe ici
}
```

## Pièges courants

- Laisser le médiateur grossir jusqu'à tout savoir.
- Continuer à relier les objets entre eux en direct.

## À retenir

- Les objets ne se connaissent plus.
- Le médiateur coordonne.
