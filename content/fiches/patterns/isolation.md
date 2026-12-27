---
mot: "ISOLATION"
titre: "Isolation"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Le niveau par défaut n'empêche pas toutes les anomalies."
    reponse: vrai
    explication: "Selon la base."
    phrase: "Niveaux croissants."
  - affirmation: "Toutes les bases sont sérialisables par défaut."
    reponse: faux
    explication: "Non."
    phrase: "Ignorer le niveau par défaut."
---

## Définition

L'**isolation** **cache les transactions** en cours entre elles.

## Analogie

Des cabines d'essayage.

## En Java

```java
class Tx2 { java.sql.Connection c; void set() throws Exception { c.setTransactionIsolation(java.sql.Connection.TRANSACTION_SERIALIZABLE); } }
```

## Pièges courants

- Ignorer le niveau par défaut.
- Croire que tout est sérialisable.

## À retenir

- Niveaux croissants.
- Plus d'isolation, moins de débit.
