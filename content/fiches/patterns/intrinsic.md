---
mot: "INTRINSIC"
titre: "État intrinsèque"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "L'état intrinsèque peut servir à des milliers d'objets."
    reponse: vrai
    explication: "Il ne change pas."
    phrase: "Partagé donc immuable."
  - affirmation: "L'état intrinsèque dépend de la position."
    reponse: faux
    explication: "C'est l'extrinsèque."
    phrase: "Y mettre la position."
---

## Définition

L'**état intrinsèque** est **partagé** et ne dépend pas de l'usage.

## Analogie

La forme d'un caractère d'imprimerie.

## En Java

```java
record Glyph(char symbol) { }   // état intrinsèque, immuable et partagé
```

## Pièges courants

- Y mettre la position.
- Le modifier après partage.

## À retenir

- Partagé donc immuable.
- Indépendant du contexte.
