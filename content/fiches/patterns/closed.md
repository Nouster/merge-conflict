---
mot: "CLOSED"
titre: "Fermé à la modification"
niveau: 3
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un nouveau tarif peut s'ajouter sans modifier `Billing`."
    reponse: vrai
    explication: "On écrit une nouvelle classe."
    phrase: "On corrige les bugs."
  - affirmation: "« Fermé » interdit de corriger un bug."
    reponse: faux
    explication: "Il vise les évolutions."
    phrase: "Interdire toute correction de bug au nom du principe."
---

## Définition

**Fermé à la modification** : on évite de **retoucher un code éprouvé** pour ajouter un comportement.

## Analogie

Un appareil scellé qui accepte des accessoires.

## En Java

```java
interface Fee { int of(int amount); }
class Billing {
    int bill(int amount, Fee fee) { return amount + fee.of(amount); }   // inchangé pour un nouveau tarif
}
```

## Pièges courants

- Interdire toute correction de bug au nom du principe.
- Ajouter un `if` par nouveau cas dans la même méthode.

## À retenir

- On corrige les bugs.
- On étend sans retoucher.
