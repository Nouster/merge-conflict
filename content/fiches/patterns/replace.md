---
mot: "REPLACE"
titre: "Remplacer"
niveau: 2
voir_aussi: ["PARAMETER", "STRANGLER", "COMMENTS"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un refactoring « Replace » garde le comportement."
    reponse: vrai
    explication: "Il change la forme."
    phrase: "Petits pas."
  - affirmation: "Remplacer un conditionnel par le polymorphisme change le résultat."
    reponse: faux
    explication: "Le résultat reste."
    phrase: "Tout remplacer d'un coup."
---

## Définition

**Remplacer** une construction par une meilleure est le cœur de nombreux **refactorings**.

## Analogie

Changer une pièce usée sans changer la machine.

## En Java

```java
class Fee {
    interface Rule { int apply(int n); }   // remplace un switch sur le type
    int total(int n, Rule r) { return r.apply(n); }
}
```

## Pièges courants

- Tout remplacer d'un coup.
- Remplacer sans test.

## À retenir

- Petits pas.
- Même comportement.
