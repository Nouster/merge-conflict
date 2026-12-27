---
mot: "TEST"
titre: "Test"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un bon test échoue quand le comportement change."
    reponse: vrai
    explication: "Il protège."
    phrase: "Automatique."
  - affirmation: "Un test garantit l'absence de bugs."
    reponse: faux
    explication: "Il en détecte."
    phrase: "Tester l'implémentation plutôt que le comportement."
---

## Définition

Un **test** **vérifie automatiquement** un comportement.

## Analogie

Une répétition avant le spectacle.

## En Java

```java
class Sum {
    static void check() { if (1 + 1 != 2) throw new AssertionError(); }   // vérification
}
```

## Pièges courants

- Tester l'implémentation plutôt que le comportement.
- Des tests qui dépendent l'un de l'autre.

## À retenir

- Automatique.
- Répétable.
