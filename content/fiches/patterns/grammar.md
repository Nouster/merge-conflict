---
mot: "GRAMMAR"
titre: "Grammaire"
niveau: 3
voir_aussi: ["THROTTLE", "SNAPSHOT", "TOKEN"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "L'Interprète représente chaque règle par une classe."
    reponse: vrai
    explication: "Grammaires simples."
    phrase: "Une classe par règle."
  - affirmation: "L'Interprète convient aux grammaires géantes."
    reponse: faux
    explication: "Préférer un générateur."
    phrase: "Ambiguïté non traitée."
---

## Définition

Une **grammaire** définit les **phrases valides** d'un langage.

## Analogie

Les règles d'un jeu.

## En Java

```java
interface Expr { int eval(); }
record Num(int v) implements Expr { public int eval() { return v; } }
```

## Pièges courants

- Ambiguïté non traitée.
- Interpréter une grammaire énorme à la main.

## À retenir

- Une classe par règle.
- Petite.
