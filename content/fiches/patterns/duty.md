---
mot: "DUTY"
titre: "Responsabilité"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une classe aux responsabilités claires est plus facile à changer."
    reponse: vrai
    explication: "Les effets restent locaux."
    phrase: "Une classe, une raison de changer."
  - affirmation: "Plus une classe a de responsabilités, mieux c'est."
    reponse: faux
    explication: "C'est l'inverse."
    phrase: "Mélanger calcul, stockage et affichage."
---

## Définition

Une **responsabilité** est la **charge confiée à une classe** : une raison de changer.

## Analogie

Chaque métier d'une équipe.

## En Java

```java
class Invoice { int total() { return 0; } }
class Printer { void print(Invoice i) { } }   // imprimer est une autre charge
```

## Pièges courants

- Mélanger calcul, stockage et affichage.
- Découper à l'excès.

## À retenir

- Une classe, une raison de changer.
- Cela limite les effets de bord.
