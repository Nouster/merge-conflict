---
mot: "ROLLBACK"
titre: "Retour arrière"
niveau: 2
voir_aussi: ["ORIGIN", "ACCEPT", "PREDICATE"]
docs:
  - titre: "Refactoring.Guru – Patrons comportementaux"
    url: https://refactoring.guru/fr/design-patterns/behavioral-patterns
defis:
  - affirmation: "Un effet externe n'est pas annulé par un rollback."
    reponse: vrai
    explication: "Un envoi reste."
    phrase: "Tout ou rien."
  - affirmation: "Un rollback rappelle les courriels envoyés."
    reponse: faux
    explication: "Non."
    phrase: "Croire qu'il annule un courriel envoyé."
---

## Définition

Un **rollback** **annule** les changements d'une transaction.

## Analogie

Rayer une écriture avant de valider.

## En Java

```java
class Tx {
    void rollback() { }   // revient à l'état d'avant
}
```

## Pièges courants

- Croire qu'il annule un courriel envoyé.
- Attraper l'exception et valider quand même.

## À retenir

- Tout ou rien.
- Seulement ce qui est transactionnel.
