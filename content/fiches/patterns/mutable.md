---
mot: "MUTABLE"
titre: "Mutable"
niveau: 3
voir_aussi: ["PRECOND", "FAILFAST", "INVERSION"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Modifier une clé de `HashMap` la rend introuvable."
    reponse: vrai
    explication: "Son hash change."
    phrase: "Préférer l'immuable."
  - affirmation: "Les objets mutables sont sûrs entre threads."
    reponse: faux
    explication: "Non sans synchronisation."
    phrase: "L'utiliser comme clé de map."
---

## Définition

Un objet **mutable** **change d'état** après sa création.

## Analogie

Un tableau blanc.

## En Java

```java
class Point { int x; void move() { x++; } }   // mutable
```

## Pièges courants

- L'utiliser comme clé de map.
- Le partager entre threads sans protection.

## À retenir

- Préférer l'immuable.
- Copier si partagé.
