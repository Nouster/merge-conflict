---
mot: "SINGLE"
titre: "Unique"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une classe qui calcule et imprime a deux raisons de changer."
    reponse: vrai
    explication: "Il vaut mieux séparer."
    phrase: "Une raison de changer."
  - affirmation: "Ce principe impose une méthode par classe."
    reponse: faux
    explication: "Il parle de raison de changer."
    phrase: "Réduire chaque classe à une méthode."
---

## Définition

Le principe de **responsabilité unique** : une classe n'a **qu'une raison de changer**.

## Analogie

Chaque couteau son usage.

## En Java

```java
class Invoice { int total() { return 10; } }
class InvoicePrinter { void print(Invoice i) { } }   // une seule charge chacune
```

## Pièges courants

- Réduire chaque classe à une méthode.
- Mêler calcul et affichage.

## À retenir

- Une raison de changer.
- C'est le « S » de SOLID.
