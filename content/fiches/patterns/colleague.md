---
mot: "COLLEAGUE"
titre: "Collègue"
niveau: 2
voir_aussi: ["ORIGIN", "ACCEPT", "PREDICATE"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Un collègue ne connaît que le médiateur."
    reponse: vrai
    explication: "Pas ses pairs."
    phrase: "Une seule référence."
  - affirmation: "Chaque collègue connaît tous les autres."
    reponse: faux
    explication: "Non."
    phrase: "Références directes entre collègues."
---

## Définition

Les **collègues** du Mediator **parlent au médiateur**, pas entre eux.

## Analogie

Des pilotes qui passent par la tour.

## En Java

```java
interface Mediator { void send(String m, Colleague from); }
class Colleague { Mediator hub; void say(String m) { hub.send(m, this); } }
```

## Pièges courants

- Références directes entre collègues.
- Un médiateur dieu.

## À retenir

- Une seule référence.
- Ils restent simples.
