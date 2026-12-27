---
mot: "LEDGER"
titre: "Grand livre"
niveau: 3
voir_aussi: ["INBOUND", "PACKAGE", "PADDING"]
docs:
  - titre: "Refactoring.Guru – Catalogue des patrons"
    url: https://refactoring.guru/fr/design-patterns/catalog
defis:
  - affirmation: "Une erreur se corrige par une écriture inverse."
    reponse: vrai
    explication: "Historique intact."
    phrase: "Ajout seul."
  - affirmation: "On efface la ligne fautive."
    reponse: faux
    explication: "Non."
    phrase: "Modifier une ligne."
---

## Définition

Un **grand livre** enregistre des écritures **immuables**.

## Analogie

Le livre de comptes.

## En Java

```java
record Entry2(long amount, String label) { }
```

## Pièges courants

- Modifier une ligne.
- Sans horodatage.

## À retenir

- Ajout seul.
- Audit.
