---
mot: "SURROGATE"
titre: "Substitut"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Le proxy sert de remplaçant à l'objet réel."
    reponse: vrai
    explication: "Avec la même interface."
    phrase: "Même interface."
  - affirmation: "Un substitut a toujours une interface différente."
    reponse: faux
    explication: "Elle est la même."
    phrase: "Changer l'interface du substitut."
---

## Définition

Un **substitut** (surrogate) **tient la place** d'un autre objet ; un proxy en est un.

## Analogie

La doublure d'un acteur.

## En Java

```java
interface Image { void draw(); }
class Stand implements Image { public void draw() { } }   // remplaçant
```

## Pièges courants

- Changer l'interface du substitut.
- Exposer la réalité derrière.

## À retenir

- Même interface.
- Il contrôle l'accès.
