---
mot: "RETRY"
titre: "Reprise"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Seules les erreurs passagères méritent une reprise."
    reponse: vrai
    explication: "Pas un 400."
    phrase: "Backoff."
  - affirmation: "Toute erreur se réessaie."
    reponse: faux
    explication: "Non."
    phrase: "Reprendre sans délai."
---

## Définition

Une **reprise** **retente** une opération après un échec passager.

## Analogie

Rappeler après une occupation.

## En Java

```java
class Retry2 { boolean run(java.util.function.BooleanSupplier op) { for (int i = 0; i < 3; i++) if (op.getAsBoolean()) return true; return false; } }
```

## Pièges courants

- Reprendre sans délai.
- Reprendre des écritures non idempotentes.

## À retenir

- Backoff.
- Limite.
