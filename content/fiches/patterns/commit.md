---
mot: "COMMIT"
titre: "Commit"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Après le commit, la transaction ne s'annule plus par rollback."
    reponse: vrai
    explication: "Définitif."
    phrase: "Atomique."
  - affirmation: "Un rollback suit un commit."
    reponse: faux
    explication: "Trop tard."
    phrase: "Valider avant de finir."
---

## Définition

Un **commit** **valide** des changements de façon définitive.

## Analogie

Signer un contrat.

## En Java

```java
class Tx3 { void done(java.sql.Connection c) throws Exception { c.commit(); } }
```

## Pièges courants

- Valider avant de finir.
- Confondre commit Git et commit de base.

## À retenir

- Atomique.
- Durable.
